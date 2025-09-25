package main

import (
    "fmt"
    "net/http"
)

// handler = fonction qui répond quand quelqu’un visite une URL
func handler(w http.ResponseWriter, r *http.Request) {
    fmt.Fprintln(w, "Hello depuis mon serveur Go 🚀")
}

func main() {
    // Associe "/" avec la fonction handler
    http.HandleFunc("/", handler)

    fmt.Println("Serveur en écoute sur http://localhost:8081")
    // Démarre le serveur sur le port 8080
    err := http.ListenAndServe(":8081", nil)
    if err != nil {
        fmt.Println("Erreur serveur:", err)
    }
}