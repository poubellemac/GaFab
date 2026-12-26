class_name Salle
extends Node2D
## La clairière (salle M1 du chapitre 1) : vagues de vélociraptors, puis les sorties s'ouvrent.

const RAPTOR := preload("res://scenes/raptor.tscn")
const PIERRE := preload("res://scenes/pierre.tscn")
const PIECE := preload("res://scenes/piece.tscn")
const ROCHER := preload("res://scenes/rocher.tscn")

@export var vagues: Array[int] = [2, 3, 4]
@export var distance_apparition := 40.0 ## jamais plus près de Gron Gron (2,5 GG)
@export var attaquants_max := 0 ## raptors qui attaquent en même temps (0 : tous)
@export var zone := Rect2(48, 50, 224, 112) ## là où l'on marche

var vague := 0
var ouverte := false
var finie := false
var _attente_vague := 1.5
var _temps_fin := 0.0

@onready var _monde: Node2D = $Monde
@onready var _heros: Heros = $Monde/Heros
@onready var _troncs: Node2D = $Monde/Troncs
@onready var _fleches: Node2D = $Fleches
@onready var _hud: Interface = $Interface
@onready var _effets: Effets = $Effets


func _ready() -> void:
	_heros.tir.connect(_sur_tir)
	_heros.touche.connect(_sur_blessure)
	_heros.mort.connect(_sur_mort)
	_heros.roulade.connect(func() -> void: _effets.son("roulade"))
	_placer_rochers_au_hasard()
	_hud.coeurs(_heros.coeurs)
	_hud.pieces(Partie.pieces)
	_hud.message("La clairière en 3D" if Partie.en_3d else "La clairière", 2.5)


func _physics_process(delta: float) -> void:
	if finie:
		_temps_fin += delta
		if _temps_fin > 0.8 and Input.is_mouse_button_pressed(MOUSE_BUTTON_LEFT):
			if _heros.coeurs > 0:
				Partie.recommencer()
			else:
				Partie.rejouer_la_salle()
		return
	if ouverte:
		_fleches.visible = int(Time.get_ticks_msec() / 350.0) % 2 == 0
		if not Rect2(28, 30, 264, 160).has_point(_heros.position):
			_sortir()
		return
	_gerer_vagues(delta)
	_choisir_attaquants()


## Un raptor qui attaque garde sa place ; une place libre va au plus proche.
func _choisir_attaquants() -> void:
	if attaquants_max <= 0:
		return
	var en_attente: Array[Raptor] = []
	var places := attaquants_max
	for raptor: Raptor in get_tree().get_nodes_in_group("raptors"):
		if raptor.attaque:
			places -= 1
		elif raptor.dangereux():
			en_attente.append(raptor)
	en_attente.sort_custom(func(a: Raptor, b: Raptor) -> bool:
		return a.position.distance_to(_heros.position) < b.position.distance_to(_heros.position))
	for raptor in en_attente.slice(0, maxi(0, places)):
		raptor.attaque = true



func _gerer_vagues(delta: float) -> void:
	var restants := get_tree().get_nodes_in_group("raptors").size()
	if vague >= vagues.size():
		if restants == 0:
			_ouvrir()
		return
	# la dernière vague sort dès qu'il ne reste qu'un raptor
	var seuil := 1 if vague == vagues.size() - 1 else 0
	if restants > seuil:
		return
	_attente_vague -= delta
	if _attente_vague > 0.0:
		return
	_attente_vague = 1.0
	vague += 1
	_hud.message("Vague %d / %d" % [vague, vagues.size()], 1.5)
	for i in vagues[vague - 1]:
		_faire_entrer_raptor()


func _faire_entrer_raptor() -> void:
	var depart := Vector2.ZERO
	var arrivee := Vector2.ZERO
	for essai in 15:
		match randi() % 3:
			0:
				arrivee = Vector2(zone.position.x + 8, randf_range(zone.position.y + 10, zone.end.y - 8))
				depart = arrivee - Vector2(30, 0)
			1:
				arrivee = Vector2(zone.end.x - 8, randf_range(zone.position.y + 10, 118))
				depart = arrivee + Vector2(30, 0)
			2:
				arrivee = Vector2(randf_range(zone.position.x + 12, zone.end.x - 12), zone.position.y + 8)
				depart = arrivee - Vector2(0, 24)
		if arrivee.distance_to(_heros.position) >= distance_apparition:
			break
	var raptor: Raptor = RAPTOR.instantiate()
	raptor.position = depart
	raptor.arrivee = arrivee
	raptor.cible = _heros
	raptor.attaque = attaquants_max <= 0
	raptor.vaincu.connect(_sur_raptor_vaincu)
	_monde.add_child(raptor)
	_effets.jouer("feuilles", arrivee)


func _placer_rochers_au_hasard() -> void:
	var nombre := randi_range(1, 2)
	for essai in 100:
		if nombre == 0:
			return
		var endroit := Vector2(randf_range(80, 210), randf_range(74, 146)).round()
		if endroit.distance_to(_heros.position) < 36 or endroit.distance_to(Vector2(160, 60)) < 30:
			continue
		var libre := true
		for rocher: Node2D in get_tree().get_nodes_in_group("rochers"):
			if rocher.position.distance_to(endroit) < 40:
				libre = false
		if libre:
			var nouveau: Node2D = ROCHER.instantiate()
			nouveau.position = endroit
			_monde.add_child(nouveau)
			nombre -= 1


func _ouvrir() -> void:
	ouverte = true
	_troncs.queue_free()
	_hud.message("Les sorties sont ouvertes !", 2.5)


## Quelle que soit la sortie : la salle jouée en 2D se rejoue en 3D, puis l'essai est fini.
func _sortir() -> void:
	if Partie.en_3d:
		_terminer("Bravo ! Fin de l'essai.", "Un clic pour rejouer")
		return
	finie = true
	_temps_fin = -INF
	_heros.set_physics_process(false)
	Partie.passer_en_3d()


func _terminer(titre: String, suite: String) -> void:
	finie = true
	_temps_fin = 0.0
	_heros.set_physics_process(false)
	_hud.panneau(titre, suite)


func _lacher_piece(endroit: Vector2) -> void:
	var piece: Piece = PIECE.instantiate()
	piece.position = endroit.clamp(zone.position, zone.end)
	piece.cible = _heros
	piece.ramassee.connect(_sur_piece)
	_monde.add_child(piece)


func _sur_tir(depart: Vector2, direction: Vector2) -> void:
	var pierre: Pierre = PIERRE.instantiate()
	pierre.position = depart
	pierre.direction = direction
	pierre.a_touche.connect(_sur_impact)
	pierre.finie.connect(func(endroit: Vector2) -> void: _effets.jouer("eclats", endroit))
	add_child(pierre)
	_effets.son("lancer")


func _sur_impact(ennemi: Raptor, _direction: Vector2, rebond: bool) -> void:
	_effets.son("touche")
	if rebond:
		_lacher_piece(ennemi.position + Vector2(8, 0))
		_hud.message("Touché par rebond : pièce bonus !", 1.5)


func _sur_raptor_vaincu(raptor: Raptor) -> void:
	_effets.jouer("fumee", raptor.position + Vector2(0, -6))
	_effets.son("vaincu")
	_lacher_piece(raptor.position)


func _sur_piece(_endroit: Vector2) -> void:
	Partie.pieces += 1
	_hud.pieces(Partie.pieces)
	_effets.son("piece")


func _sur_blessure(coeurs: int) -> void:
	_hud.coeurs(coeurs)
	_effets.son("blesse")


func _sur_mort() -> void:
	_terminer("Gron Gron est tombé", "Un clic pour recommencer")
