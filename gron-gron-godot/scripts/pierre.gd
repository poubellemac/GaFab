class_name Pierre
extends Area2D
## Pierre lancée par Gron Gron. Elle rebondit sur les murs et les rochers ;
## toucher un ennemi après un rebond rapporte une pièce de plus.

signal a_touche(ennemi: Raptor, direction: Vector2, rebond: bool)
signal finie(endroit: Vector2)

@export var vitesse := 106.7 ## pixels par seconde
@export var portee := 71.0 ## pixels (un tiers de la salle)
@export var degats := 1

var direction := Vector2.RIGHT
var _parcouru := 0.0
var _rebond := false


func _physics_process(delta: float) -> void:
	var pas := direction * vitesse * delta
	var requete := PhysicsRayQueryParameters2D.create(position, position + pas + direction * 2, 1)
	var choc := get_world_2d().direct_space_state.intersect_ray(requete)
	if choc and choc.normal != Vector2.ZERO:
		direction = direction.bounce(choc.normal)
		_rebond = true
	else:
		position += pas
	_parcouru += pas.length()
	rotation += delta * 14
	for corps in get_overlapping_bodies():
		if corps is Raptor:
			a_touche.emit(corps, direction, _rebond)
			corps.recevoir(degats, direction)
			_finir()
			return
	if _parcouru >= portee:
		_finir()


func _finir() -> void:
	finie.emit(position)
	queue_free()
