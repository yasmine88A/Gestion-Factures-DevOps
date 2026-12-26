output "frontend_url" {
  description = "URL du frontend"
  value       = "http://localhost:${var.frontend_port}"
}

output "backend_url" {
  description = "URL du backend"
  value       = "http://localhost:${var.backend_port}"
}

output "health_url" {
  description = "URL de verification du backend"
  value       = "http://localhost:${var.backend_port}/api/health"
}

output "network_name" {
  description = "Nom du reseau Docker"
  value       = docker_network.facturation.name
}

output "mongo_volume" {
  description = "Volume de persistance MongoDB"
  value       = docker_volume.mongo_data.name
}

output "containers" {
  description = "Conteneurs deployes"
  value = [
    docker_container.mongo.name,
    docker_container.api.name,
    docker_container.frontend.name
  ]
}