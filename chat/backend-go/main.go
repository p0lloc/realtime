package main

import (
	"fmt"
	"log"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/websocket/v2"
)

type User struct {
	Name string
	Conn *websocket.Conn
}

var (
	connections []*User
)

func main() {
	app := fiber.New()

	app.Get("/", websocket.New(func(c *websocket.Conn) {
		name := c.Query("name")

		user := &User{
			Name: name,
			Conn: c,
		}

		connections = append(connections, user)

		broadcast(fmt.Sprintf("%s joined the room", user.Name))

		for {
			_, msg, err := c.ReadMessage()
			if err != nil {
				break
			}
			broadcast(fmt.Sprintf("%s: %s", user.Name, string(msg)))
		}

		for i, u := range connections {
			if u.Conn == c {
				connections = append(connections[:i], connections[i+1:]...)
				break
			}
		}

		broadcast(fmt.Sprintf("%s left the room", user.Name))
	}))

	log.Fatal(app.Listen(":9000"))
}

func broadcast(msg string) {
	for _, u := range connections {
		if err := u.Conn.WriteMessage(1, []byte(msg)); err != nil {
			fmt.Println("write error:", err)
		}
	}
}
