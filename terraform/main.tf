# ==============================
# RESEAU DOCKER
# ==============================

resource "docker_network" "facturation" {
  name = "${var.project_name}-network"
}

# ==============================
# VOLUME MONGODB
# ==============================

resource "docker_volume" "mongo_data" {
  name = "${var.project_name}-mongo-data"
}

# ==============================
# IMAGES DOCKER
# ==============================

resource "docker_image" "mongo" {
  name         = "mongo:7"
  keep_locally = true
}

resource "docker_image" "api" {
  name         = "yasmine8888/gestion-factures-api:${var.image_tag}"
  keep_locally = true
}

resource "docker_image" "frontend" {
  name         = "yasmine8888/gestion-factures-frontend:${var.image_tag}"
  keep_locally = true
}

# ==============================
# CONTENEUR MONGODB
# ==============================

resource "docker_container" "mongo" {
  name    = "${var.project_name}-mongo"
  image   = docker_image.mongo.image_id
  restart = "unless-stopped"

  networks_advanced {
    name    = docker_network.facturation.name
    aliases = ["mongo"]
  }

  volumes {
    volume_name    = docker_volume.mongo_data.name
    container_path = "/data/db"
  }

  healthcheck {
    test     = ["CMD", "mongosh", "--eval", "db.adminCommand('ping')"]
    interval = "10s"
    timeout  = "5s"
    retries  = 5
  }

  wait         = true
  wait_timeout = 120
}

# ==============================
# CONTENEUR BACKEND
# ==============================

resource "docker_container" "api" {
  name    = "${var.project_name}-api"
  image   = docker_image.api.image_id
  restart = "unless-stopped"

  ports {
    internal = 8080
    external = var.backend_port
    ip       = "127.0.0.1"
  }

  env = [
    "SPRING_DATA_MONGODB_URI=mongodb://mongo:27017/facturation",
    "APP_CORS_ORIGINS=http://localhost:${var.frontend_port}",
    "FIREBASE_SERVICE_ACCOUNT=file:/run/secrets/firebase_service_account"
  ]

  volumes {
    host_path      = var.firebase_key_path
    container_path = "/run/secrets/firebase_service_account"
    read_only      = true
  }

  networks_advanced {
    name    = docker_network.facturation.name
    aliases = ["api", "facturation-api"]
  }

  depends_on = [docker_container.mongo]
}

# ==============================
# CONTENEUR FRONTEND
# ==============================

resource "docker_container" "frontend" {
  name    = "${var.project_name}-frontend"
  image   = docker_image.frontend.image_id
  restart = "unless-stopped"

  ports {
    internal = 80
    external = var.frontend_port
    ip       = "127.0.0.1"
  }

  networks_advanced {
    name = docker_network.facturation.name
  }

  depends_on = [docker_container.api]
}