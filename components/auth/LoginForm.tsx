"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { getBilingual } from "@/lib/i18n"

export function LoginForm() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (username === "analyst" && password === "123") {
      localStorage.setItem("sme_logged_in", "true")
      localStorage.setItem("sme_username", username)
      window.location.href = "/portfolio"
    } else {
      setError("Invalid credentials. Username: analyst, Password: 123")
    }
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold text-center">{getBilingual("appTitle")}</CardTitle>
        <CardDescription className="text-center">Enter your credentials to access the portal</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="username">{getBilingual("username")}</Label>
            <Input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="analyst"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">{getBilingual("password")}</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="123"
              required
            />
          </div>

          {error && <div className="text-sm text-destructive text-center">{error}</div>}

          <Button type="submit" className="w-full">
            {getBilingual("login")}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
