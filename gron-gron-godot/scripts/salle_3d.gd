extends Node3D
## Montre une salle 2D en 3D, par les yeux de Gron Gron.
##
## La salle 2D tourne normalement, mais elle est cachée : elle garde toutes les règles
## (vagues, dégâts, pièces, sorties). Ici, on ne fait que dessiner ce qui s'y passe.
## Pour passer une autre salle en 3D, il suffit de changer « salle_2d ».
## Repère : 16 pixels = 1 unité ; le x de la 2D reste x, le y de la 2D devient z.

const PIXELS := 16.0
const MODELES := {
	"arbre": preload("res://modeles/arbre.glb"),
	"sapin": preload("res://modeles/sapin.glb"),
	"rocher": preload("res://modeles/rocher.glb"),
	"tronc": preload("res://modeles/tronc.glb"),
	"fleche": preload("res://modeles/fleche.glb"),
	"piece": preload("res://modeles/piece.glb"),
	"pierre": preload("res://modeles/pierre.glb"),
	"raptor": preload("res://modeles/raptor.glb"),
	"gron_gron": preload("res://modeles/gron_gron.glb"),
}
const COULEURS_EFFETS := {
	"feuilles": Color("74a334"), "eclats": Color("b7bfa9"), "fumee": Color("fff6e4"),
}

@export var salle_2d: PackedScene
@export var derriere_le_dos := false ## touche V en jeu : caméra derrière Gron Gron
@export var hauteur_yeux := 0.72
@export var recul := 2.4 ## distance de la caméra derrière le dos
@export var sensibilite := 0.0028 ## vitesse de la souris
@export var vitesse_raptors := 0.7 ## en 3D, 30 % plus lents qu'en 2D
@export var attaquants_max := 2 ## les autres raptors tournent autour en attendant
@export var duree_plongee := 2.2 ## secondes : la caméra descend du ciel jusqu'aux yeux

var _salle: Salle
var _heros: Heros
var _corps_heros: Node3D
var _visuels := {} ## objet 2D -> son modèle 3D
var _inclinaison := -0.06
var _temps := 0.0
var _avant := Vector2.ZERO
var _apres := Vector2.ZERO
var _lancer := 1.0
var _blanc := StandardMaterial3D.new()

@onready var _camera: Camera3D = $Camera
@onready var _main: Node3D = $Camera/Main
@onready var _alertes: Control = $Alertes/Dessin


func _ready() -> void:
	Partie.en_3d = true
	get_window().content_scale_mode = Window.CONTENT_SCALE_MODE_CANVAS_ITEMS
	_blanc.albedo_color = Color.WHITE
	_blanc.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	_salle = salle_2d.instantiate()
	_salle.visible = false
	_salle.attaquants_max = attaquants_max
	add_child(_salle)
	_heros = _salle.get_node("Monde/Heros")
	_heros.premiere_personne = true
	_salle.get_node("Interface").viseur_au_centre = true
	_salle.get_node("Effets").joue.connect(_jouer_effet)
	_heros.tir.connect(func(_depart: Vector2, _direction: Vector2) -> void: _lancer = 0.0)
	_poser_sol()
	_planter_foret()
	for objet in _salle.get_node("Monde").get_children() + _salle.get_node("Fleurs").get_children():
		_montrer(objet)
	for tronc in _salle.get_node("Monde/Troncs").get_children():
		_montrer(tronc)
	for fleche in _salle.get_node("Fleches").get_children():
		_montrer(fleche)
	_salle.get_node("Monde").child_entered_tree.connect(_montrer)
	_salle.child_entered_tree.connect(_montrer)
	_apres = _heros.position
	_avant = _apres
	_salle.process_mode = Node.PROCESS_MODE_DISABLED
	Input.mouse_mode = Input.MOUSE_MODE_CAPTURED


func _exit_tree() -> void:
	Partie.en_3d = false
	get_window().content_scale_mode = Window.CONTENT_SCALE_MODE_VIEWPORT


func _unhandled_input(evenement: InputEvent) -> void:
	if evenement is InputEventMouseMotion and Input.mouse_mode == Input.MOUSE_MODE_CAPTURED:
		if _temps >= duree_plongee and _heros.coeurs > 0:
			_heros.cap = wrapf(_heros.cap + evenement.screen_relative.x * sensibilite, -PI, PI)
			_inclinaison = clampf(_inclinaison - evenement.screen_relative.y * sensibilite, -0.6, 0.5)
	elif evenement is InputEventKey and evenement.pressed and not evenement.echo:
		if evenement.physical_keycode == KEY_ESCAPE:
			Input.mouse_mode = Input.MOUSE_MODE_VISIBLE
		elif evenement.physical_keycode == KEY_V:
			derriere_le_dos = not derriere_le_dos
	elif evenement is InputEventMouseButton and evenement.pressed:
		Input.mouse_mode = Input.MOUSE_MODE_CAPTURED


func _physics_process(_delta: float) -> void:
	_avant = _apres
	_apres = _heros.position


func _process(delta: float) -> void:
	_temps += delta
	if _temps >= duree_plongee and _salle.process_mode == Node.PROCESS_MODE_DISABLED:
		_salle.process_mode = Node.PROCESS_MODE_INHERIT
	for objet: Node2D in _visuels.keys():
		_suivre(objet, _visuels[objet], delta)
	_placer_camera(delta)
	_alertes.queue_redraw()


## Point de la salle 2D (en pixels) vers la 3D.
func vers_3d(p: Vector2, hauteur := 0.0) -> Vector3:
	return Vector3(p.x / PIXELS, hauteur, p.y / PIXELS)


# ---------------------------------------------------------------- caméra

func _placer_camera(delta: float) -> void:
	var pieds := _avant.lerp(_apres, Engine.get_physics_interpolation_fraction()) + Vector2(0, -3)
	var yeux := vers_3d(pieds, hauteur_yeux)
	var orientation := Basis.from_euler(Vector3(_inclinaison, -_heros.cap - PI / 2, 0))
	var but := Transform3D(orientation, yeux)
	if derriere_le_dos:
		var place := yeux + orientation * Vector3(0.35, 0.55, recul)
		place.x = clampf(place.x, 3.2, 16.8)
		place.z = clampf(place.z, 3.3, 10.5)
		place.y = maxf(place.y, 0.3)
		but.origin = place
	if _heros.coeurs <= 0:  # il tombe
		but.origin.y = 0.2
		but.basis = but.basis.rotated(but.basis.z, 1.1)
		_camera.transform = _camera.transform.interpolate_with(but, 1.0 - exp(-6.0 * delta))
	elif _temps < duree_plongee:
		var ciel := Transform3D(Basis.from_euler(Vector3(-PI / 2, 0, 0)), Vector3(10, 9.5, 5.7))
		var avance := smoothstep(0.25, 1.0, _temps / duree_plongee)
		_camera.transform = ciel.interpolate_with(but, avance)
	else:
		if _heros.velocity != Vector2.ZERO and not derriere_le_dos:
			but.origin.y += absf(sin(_temps * 9.0)) * 0.035
		if _heros.en_roulade() and not derriere_le_dos:
			# la tête plonge et penche du côté de la roulade, sans faire le tour complet
			var elan := sin(_heros.avance_roulade() * PI)
			var cote := _heros.sens_roulade.dot(Vector2.from_angle(_heros.cap + PI / 2))
			but.origin.y -= 0.3 * elan
			but.basis = but.basis * Basis(Vector3.FORWARD, cote * 0.3 * elan)
		_camera.transform = but
	var dans_les_yeux := not derriere_le_dos and _temps >= duree_plongee and _heros.coeurs > 0
	_main.visible = dans_les_yeux
	_corps_heros.visible = not dans_les_yeux and _heros.coeurs > 0
	_lancer = minf(1.0, _lancer + delta / 0.3)
	var geste := sin(_lancer * PI)
	_main.position = Vector3(0.34, -0.27 + sin(_temps * 9.0) * 0.008, -0.55) + Vector3(-0.12, 0.16, -0.2) * geste
	_main.rotation = Vector3(-0.9 * geste, 0, 0)
	_main.get_node("Pierre").visible = _lancer >= 1.0


# ---------------------------------------------------------------- décor

## Recolle les tuiles du sol 2D en une seule image, posée à plat.
func _poser_sol() -> void:
	var sol: TileMapLayer = _salle.get_node("Sol")
	var source: TileSetAtlasSource = sol.tile_set.get_source(0)
	var tuiles := source.texture.get_image()
	if tuiles.is_compressed():
		tuiles.decompress()
	var image := Image.create_empty(320, 192, false, tuiles.get_format())
	for case in sol.get_used_cells():
		image.blit_rect(tuiles, source.get_tile_texture_region(sol.get_cell_atlas_coords(case)), case * 16)
	$Sol.material_override.albedo_texture = ImageTexture.create_from_image(image)


## Les arbres de la salle, plus une forêt autour pour fermer l'horizon.
func _planter_foret() -> void:
	var places := {"arbre": [], "sapin": []}
	for arbre: Sprite2D in _salle.get_node("Monde/Foret").get_children():
		var sorte := "sapin" if arbre.texture.region.position.x == 32 else "arbre"
		if arbre.name.begins_with("Buisson"):
			_planter_image(arbre)
		else:
			places[sorte].append(vers_3d(arbre.position + Vector2(0, -10)))
	var tirage := RandomNumberGenerator.new()
	tirage.seed = 5
	for x in range(-9, 30, 2):
		for z in range(-9, 22, 2):
			var dans_la_salle := x > -1 and x < 21 and z > 0 and z < 12
			var chemin := absi(x - 10) < 2 and z < 1 or absf(z - 6.2) < 1.8
			if not dans_la_salle and not chemin:
				var sorte := "sapin" if tirage.randf() < 0.45 else "arbre"
				places[sorte].append(Vector3(x + tirage.randf_range(-0.5, 0.5), 0, z + tirage.randf_range(-0.5, 0.5)))
	for sorte: String in places:
		var groupe := MultiMesh.new()
		groupe.transform_format = MultiMesh.TRANSFORM_3D
		groupe.mesh = _maillage(MODELES[sorte])
		groupe.instance_count = places[sorte].size()
		for i in groupe.instance_count:
			var taille := tirage.randf_range(1.05, 1.35)
			var base := Basis(Vector3.UP, tirage.randi() % 4 * PI / 2).scaled(Vector3(1, taille, 1))
			groupe.set_instance_transform(i, Transform3D(base, places[sorte][i]))
		var foret := MultiMeshInstance3D.new()
		foret.multimesh = groupe
		add_child(foret)


func _maillage(modele: PackedScene) -> Mesh:
	var racine := modele.instantiate()
	var maillage: Mesh = racine.find_children("*", "MeshInstance3D", true, false)[0].mesh
	racine.free()
	return maillage


## Fleurs et buissons : l'image 2D, debout, toujours tournée vers la caméra.
func _planter_image(source: Sprite2D) -> void:
	var plante := Sprite3D.new()
	plante.texture = source.texture
	plante.pixel_size = 0.7 / PIXELS
	plante.billboard = BaseMaterial3D.BILLBOARD_FIXED_Y
	plante.alpha_cut = SpriteBase3D.ALPHA_CUT_DISCARD
	plante.texture_filter = BaseMaterial3D.TEXTURE_FILTER_NEAREST
	plante.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	plante.position = vers_3d(source.position, 0.32)
	add_child(plante)


# ---------------------------------------------------------------- objets et personnages

func _montrer(objet: Node) -> void:
	var sorte := ""
	if objet is Heros:
		sorte = "gron_gron"
	elif objet is Raptor:
		sorte = "raptor"
		objet.vitesse *= vitesse_raptors
	elif objet is Pierre:
		sorte = "pierre"
	elif objet is Piece:
		sorte = "piece"
	elif objet.is_in_group("rochers"):
		sorte = "rocher"
	elif objet is Sprite2D and objet.name.begins_with("Tronc"):
		sorte = "tronc"
	elif objet is Sprite2D and objet.name.begins_with("Fleche"):
		sorte = "fleche"
	elif objet is Sprite2D:
		_planter_image(objet)
		return
	else:
		return
	var modele: Node3D = MODELES[sorte].instantiate()
	add_child(modele)
	_visuels[objet] = modele
	objet.tree_exiting.connect(func() -> void:
		_visuels.erase(objet)
		modele.queue_free())
	match sorte:
		"gron_gron":
			_corps_heros = modele
		"rocher":
			modele.position = vers_3d(objet.position + Vector2(0, -5))
			modele.rotation.y = randi() % 4 * PI / 2
			_visuels.erase(objet)
		"piece":
			modele.scale = Vector3.ONE * 0.7
		"tronc":
			modele.position = vers_3d(objet.position + Vector2(0, -7))
			if absf(objet.position.x - 160) > 60:
				modele.rotation.y = PI / 2
			_visuels.erase(objet)


## Recopie la position et l'état d'un objet 2D sur son modèle.
func _suivre(objet: Node2D, modele: Node3D, delta: float) -> void:
	if objet is Pierre:
		modele.position = vers_3d(objet.position, 0.5)
		modele.rotation = Vector3(objet.rotation, objet.rotation * 0.7, 0)
	elif objet is Piece:
		modele.position = vers_3d(objet.position, 0.35 - (objet.get_node("Sprite").position.y + 5) / PIXELS)
		modele.rotation.y = _temps * 4.0
		modele.visible = objet.visible
	elif objet is Raptor:
		var place := vers_3d(objet.position + Vector2(0, -5))
		if modele.position == Vector3.ZERO:
			modele.position = place
		modele.position = modele.position.lerp(place, 1.0 - exp(-25.0 * delta))
		var vers: Vector2 = objet.velocity
		if not objet.dangereux():
			vers = _heros.position - objet.position
		_animer(modele, vers, objet.velocity.length() > 3.0, 14.0, delta)
		var image: Sprite2D = objet.get_node("Sprite")
		modele.visible = image.modulate.a > 0.9
		var touche: bool = image.material.get_shader_parameter("blanc") == 1.0
		for partie: MeshInstance3D in modele.find_children("*", "MeshInstance3D", true, false):
			partie.material_override = _blanc if touche else null
	elif objet is Heros:
		modele.position = vers_3d(objet.position + Vector2(0, -3))
		_animer(modele, Vector2.from_angle(_heros.cap), objet.velocity != Vector2.ZERO, 12.0, delta)
		var bras: Node3D = modele.find_child("bras_d", true, false)
		bras.rotation.x = -2.6 * sin(_lancer * PI)
		if _heros.en_roulade():  # galipette, vue de dos
			var sens := Vector3(_heros.sens_roulade.x, 0, _heros.sens_roulade.y)
			var tour := Basis(Vector3.UP.cross(sens).normalized(), _heros.avance_roulade() * TAU)
			var milieu := Vector3(0, 0.45, 0)
			modele.basis = tour * Basis(Vector3.UP, modele.rotation.y)
			modele.position += milieu - tour * milieu
		else:
			modele.basis = Basis(Vector3.UP, modele.rotation.y)
	else:  # flèches de sortie
		modele.position = vers_3d(objet.position, 0.9 + sin(_temps * 4.0) * 0.08)
		modele.rotation = Vector3(0, -objet.rotation, 0) + Vector3(0, PI, 0)
		modele.visible = _salle.get_node("Fleches").visible


func _animer(modele: Node3D, vers: Vector2, marche: bool, cadence: float, delta: float) -> void:
	if vers.length() > 0.5:
		modele.rotation.y = lerp_angle(modele.rotation.y, atan2(vers.x, vers.y), 1.0 - exp(-14.0 * delta))
	var pas := sin(_temps * cadence + modele.get_instance_id() % 7) * 0.8 if marche else 0.0
	for nom: String in ["jambe_g", "bras_d", "jambe_d", "bras_g", "queue", "tete"]:
		var partie: Node3D = modele.find_child(nom, true, false)
		if partie == null:
			continue
		match nom:
			"jambe_g", "bras_d":
				partie.rotation.x = pas
			"jambe_d", "bras_g":
				partie.rotation.x = -pas
			"queue":
				partie.rotation.y = pas * 0.35
			"tete":
				partie.rotation.x = absf(pas) * 0.12


## Petits cubes qui sautent : feuilles, éclats de pierre, fumée.
func _jouer_effet(nom: String, endroit: Vector2) -> void:
	var cube := BoxMesh.new()
	cube.size = Vector3.ONE * (0.12 if nom == "fumee" else 0.07)
	var matiere := StandardMaterial3D.new()
	matiere.albedo_color = COULEURS_EFFETS.get(nom, Color.WHITE)
	cube.material = matiere
	var gerbe := CPUParticles3D.new()
	gerbe.mesh = cube
	gerbe.amount = 22 if nom == "fumee" else 9
	gerbe.lifetime = 0.6
	gerbe.one_shot = true
	gerbe.explosiveness = 1.0
	gerbe.direction = Vector3.UP
	gerbe.spread = 70.0
	gerbe.initial_velocity_min = 1.0
	gerbe.initial_velocity_max = 2.6
	gerbe.gravity = Vector3(0, -6, 0)
	gerbe.position = vers_3d(endroit, 0.45)
	gerbe.finished.connect(gerbe.queue_free)
	add_child(gerbe)
	gerbe.emitting = true
