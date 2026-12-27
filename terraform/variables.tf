variable "image_tag" {
  description = "Version des images Docker Hub"
  type        = string
  default     = "main"
}

variable "backend_port" {
  description = "Port local du backend"
  type        = number
  default     = 8080
}

variable "frontend_port" {
  description = "Port local du frontend"
  type        = number
  default     = 5173
}

variable "firebase_key_path" {
  description = "Chemin absolu du fichier Firebase Service Account"
  type        = string
  sensitive   = true
}

variable "project_name" {
  description = "Nom du projet Terraform"
  type        = string
  default     = "facturation-tf"
}