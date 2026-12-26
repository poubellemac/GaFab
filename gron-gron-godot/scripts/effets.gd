class_name Effets
extends Node2D
## Petites animations et sons du décor. Chaque son est un AudioStreamPlayer enfant du même nom,
## chaque animation est rangée dans la ressource « animations ».

signal joue(nom: String, endroit: Vector2)

@export var animations: SpriteFrames


func jouer(nom: String, endroit: Vector2) -> void:
	joue.emit(nom, endroit)
	if animations == null or not animations.has_animation(nom):
		return
	var effet := AnimatedSprite2D.new()
	effet.sprite_frames = animations
	effet.position = endroit.round()
	effet.animation_finished.connect(effet.queue_free)
	add_child(effet)
	effet.play(nom)


func son(nom: String) -> void:
	var lecteur := get_node_or_null(nom) as AudioStreamPlayer
	if lecteur:
		lecteur.play()
