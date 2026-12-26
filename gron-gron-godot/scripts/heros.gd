class_name Heros
extends CharacterBody2D
## Gron Gron : marche, vise à la souris et lance des pierres.
## Les valeurs viennent du jeu web ; 1 GG (taille de Gron Gron) = 16 pixels.

signal touche(coeurs: int)
signal mort
signal roulade
signal tir(depart: Vector2, direction: Vector2)

enum { BAS, HAUT, GAUCHE, DROITE }
const IMAGE_LANCER := 4

@export var vitesse := 46.7 ## pixels par seconde (2,9 GG)
@export var recharge := 0.35 ## secondes entre deux pierres
@export var arret_au_tir := 0.2 ## secondes d'arrêt à chaque tir
@export var vitesse_roulade := 126.7 ## pixels par seconde
@export var duree_roulade := 0.25 ## secondes
@export var recharge_roulade := 0.55 ## secondes entre deux départs de roulade
@export var coeurs := 1 ## cœurs au départ (3 au maximum)
@export var invincible_apres_coup := 1.2 ## secondes

var regard := BAS
## Vue par les yeux de Gron Gron : on avance et on tire vers « cap » (angle en radians).
var premiere_personne := false
var cap := -PI / 2
var sens_roulade := Vector2.ZERO ## direction de la roulade en cours
var _roulade := 0.0
var _attente_roulade := 0.0
var _attente_tir := 0.0
var _arret := 0.0
var _invincible := 0.0
var _marche := 0.0

@onready var _sprite: Sprite2D = $Sprite


func _physics_process(delta: float) -> void:
	_attente_tir -= delta
	_arret -= delta
	_invincible -= delta
	var direction := lire_direction()
	_roulade -= delta
	_attente_roulade -= delta
	if Input.is_physical_key_pressed(KEY_SPACE) and _attente_roulade <= 0.0:
		_rouler(direction)
	velocity = Vector2.ZERO if _arret > 0.0 else direction * vitesse
	if en_roulade():
		velocity = sens_roulade * vitesse_roulade
	elif Input.is_mouse_button_pressed(MOUSE_BUTTON_LEFT) and _attente_tir <= 0.0:
		_lancer()
	elif velocity != Vector2.ZERO:
		regard = vers_regard(velocity)
	move_and_slide()
	_animer(delta)


## Touches lues par leur place sur le clavier : ZQSD en AZERTY, WASD en QWERTY, et les flèches.
func lire_direction() -> Vector2:
	var d := Vector2.ZERO
	if Input.is_physical_key_pressed(KEY_A) or Input.is_physical_key_pressed(KEY_LEFT):
		d.x -= 1
	if Input.is_physical_key_pressed(KEY_D) or Input.is_physical_key_pressed(KEY_RIGHT):
		d.x += 1
	if Input.is_physical_key_pressed(KEY_W) or Input.is_physical_key_pressed(KEY_UP):
		d.y -= 1
	if Input.is_physical_key_pressed(KEY_S) or Input.is_physical_key_pressed(KEY_DOWN):
		d.y += 1
	if premiere_personne:
		d = d.rotated(cap + PI / 2)
	return d.normalized()


func blesser(degats: int) -> void:
	if _invincible > 0.0 or coeurs <= 0:
		return
	coeurs = maxi(0, coeurs - degats)
	_invincible = invincible_apres_coup
	touche.emit(coeurs)
	if coeurs == 0:
		_sprite.rotation = PI / 2
		_sprite.modulate.a = 1.0
		set_physics_process(false)
		mort.emit()


func en_roulade() -> bool:
	return _roulade > 0.0


## Entre 0 et 1 : où en est la roulade.
func avance_roulade() -> float:
	return clampf(1.0 - _roulade / duree_roulade, 0.0, 1.0)


## Roule dans la direction de marche ; sans touche appuyée, roule en arrière.
func _rouler(direction: Vector2) -> void:
	if direction == Vector2.ZERO:
		direction = -Vector2.from_angle(cap) if premiere_personne else -_devant()
	sens_roulade = direction
	_roulade = duree_roulade
	_attente_roulade = recharge_roulade
	_arret = 0.0
	roulade.emit()


func _devant() -> Vector2:
	return [Vector2.DOWN, Vector2.UP, Vector2.LEFT, Vector2.RIGHT][regard]


static func vers_regard(d: Vector2) -> int:
	if absf(d.x) > absf(d.y):
		return DROITE if d.x > 0 else GAUCHE
	return BAS if d.y > 0 else HAUT


func _lancer() -> void:
	var main := global_position + Vector2(0, -6)
	var direction := main.direction_to(get_global_mouse_position())
	if premiere_personne:
		direction = Vector2.from_angle(cap)
	if direction == Vector2.ZERO:
		direction = Vector2.DOWN
	regard = vers_regard(direction)
	_attente_tir = recharge
	_arret = arret_au_tir
	velocity = Vector2.ZERO
	tir.emit(main + direction * 6, direction)


func _animer(delta: float) -> void:
	var image := 0
	if _arret > 0.0:
		image = IMAGE_LANCER
	elif velocity != Vector2.ZERO:
		_marche += delta * 8
		image = int(_marche) % 4
	_sprite.frame_coords = Vector2i(regard, image)
	var tour := avance_roulade() * TAU if en_roulade() else 0.0
	_sprite.rotation = -tour if sens_roulade.x < 0.0 else tour
	_sprite.modulate.a = 0.35 if _invincible > 0.0 and int(_invincible * 12) % 2 == 0 else 1.0
