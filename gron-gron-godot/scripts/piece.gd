class_name Piece
extends Node2D
## Pièce au sol : 10 secondes de vie, elle clignote à partir de 7.

signal ramassee(endroit: Vector2)

@export var duree := 10.0
@export var clignote_a := 7.0
@export var rayon := 9.0 ## distance de ramassage, en pixels

var cible: Heros
var _age := 0.0

@onready var _sprite: Sprite2D = $Sprite


func _process(delta: float) -> void:
	_age += delta
	_sprite.frame = int(_age * 8) % 4
	_sprite.position.y = -5 - absf(sin(_age * 9)) * 9 * maxf(0.0, 1.0 - _age * 2)
	visible = _age < clignote_a or int(_age * 8) % 2 == 0
	if _age > 0.25 and position.distance_to(cible.position) < rayon:
		ramassee.emit(position)
		queue_free()
	elif _age >= duree:
		queue_free()
