class_name Raptor
extends CharacterBody2D
## Vélociraptor : court vers Gron Gron et le blesse au contact.
## Règle absolue du jeu : à l'apparition, il reste immobile et inoffensif un court instant.

signal vaincu(raptor: Raptor)

@export var points_de_vie := 3
@export var vitesse := 32.7 ## pixels par seconde (0,7 fois Gron Gron)
@export var degats := 1
@export var duree_entree := 0.8 ## secondes pour sortir de la forêt
@export var duree_calme := 1.0 ## secondes immobile et inoffensif
@export var ralenti := 0.5 ## vitesse gardée quand il vient d'être touché
@export var duree_ralenti := 0.3 ## secondes

@export var distance_attente := 58.0 ## pixels : il tourne à cette distance quand il attend son tour

var cible: Heros
var attaque := true ## faux : il tourne autour de Gron Gron en attendant son tour
var arrivee := Vector2.ZERO ## l'endroit où il sort de la forêt
var _entree := 0.0
var _calme := 0.0
var _ralenti := 0.0
var _flash := 0.0
var _marche := 0.0
var _contour := 1.0 ## sens choisi pour contourner un rocher
var _contourne := 0.0

@onready var _sprite: Sprite2D = $Sprite
@onready var _collision: CollisionShape2D = $Collision


func _ready() -> void:
	_entree = duree_entree
	_calme = duree_calme
	_marche = randf() * 4
	_contour = 1.0 if randf() < 0.5 else -1.0
	_collision.disabled = true


func _physics_process(delta: float) -> void:
	_ralenti -= delta
	_flash -= delta
	_contourne -= delta
	velocity = Vector2.ZERO
	if _entree > 0.0:
		_entree -= delta
		velocity = (arrivee - position) * 3.0
		position += velocity * delta
		if _entree <= 0.0:
			_collision.disabled = false
	elif _calme > 0.0:
		_calme -= delta
	elif cible.coeurs > 0:
		_courir()
	_animer(delta)


func dangereux() -> bool:
	return _entree <= 0.0 and _calme <= 0.0


func recevoir(degats_recus: int, direction: Vector2) -> void:
	if _entree > 0.0 or points_de_vie <= 0:
		return
	points_de_vie -= degats_recus
	_flash = 0.12
	_ralenti = duree_ralenti
	move_and_collide(direction * 3)
	if points_de_vie <= 0:
		vaincu.emit(self)
		queue_free()


func _courir() -> void:
	var direction := position.direction_to(cible.position)
	if not attaque:
		# il s'approche ou s'éloigne pour rester à bonne distance, tout en tournant
		var ecart := (position.distance_to(cible.position) - distance_attente) / 20.0
		direction = (direction * clampf(ecart, -1.0, 1.0) + direction.orthogonal() * _contour).normalized()
	elif _contourne > 0.0:
		direction = direction.rotated(_contour * 1.2)
	velocity = direction * vitesse * (ralenti if _ralenti > 0.0 else 1.0)
	velocity += _ecart_avec_les_autres()
	move_and_slide()
	for i in get_slide_collision_count():
		if get_slide_collision(i).get_collider() is StaticBody2D and _contourne <= 0.0:
			_contourne = 0.5
			if not attaque:
				_contour = -_contour
	if position.distance_to(cible.position) < 9.0:
		cible.blesser(degats)


## Les raptors s'écartent un peu pour ne pas se superposer.
func _ecart_avec_les_autres() -> Vector2:
	var ecart := Vector2.ZERO
	for autre: Raptor in get_tree().get_nodes_in_group("raptors"):
		if autre != self and position.distance_to(autre.position) < 12.0:
			ecart += autre.position.direction_to(position) * 14.0
	return ecart


func _animer(delta: float) -> void:
	var image := 0
	if velocity.length() > 3.0:
		_marche += delta * 9
		image = int(_marche) % 4
	var vers := velocity if dangereux() else position.direction_to(cible.position)
	_sprite.frame_coords = Vector2i(Heros.vers_regard(vers), image)
	var clignote := not dangereux() and _entree <= 0.0 and int(_calme * 10) % 2 == 0
	_sprite.modulate.a = 0.45 if clignote else 1.0
	(_sprite.material as ShaderMaterial).set_shader_parameter("blanc", 1.0 if _flash > 0.0 else 0.0)
