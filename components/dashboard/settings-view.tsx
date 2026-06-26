"use client"

import { useState } from "react"
import { PageHeader } from "@/components/dashboard/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"

const notificationPrefs = [
  {
    id: "new-response",
    label: "New responses",
    description: "Get notified when someone completes one of your surveys.",
    defaultOn: true,
  },
  {
    id: "weekly-digest",
    label: "Weekly digest",
    description: "A summary of your survey performance every Monday.",
    defaultOn: true,
  },
  {
    id: "survey-closed",
    label: "Survey closed",
    description: "Alert me when a survey reaches its end date.",
    defaultOn: false,
  },
  {
    id: "product-updates",
    label: "Product updates",
    description: "News about new Survly features and improvements.",
    defaultOn: false,
  },
]

export function SettingsView() {
  const [prefs, setPrefs] = useState<Record<string, boolean>>(
    Object.fromEntries(notificationPrefs.map((p) => [p.id, p.defaultOn])),
  )

  return (
    <>
      <PageHeader
        title="Settings"
        description="Manage your profile, workspace, and notification preferences."
      />

      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>Update your personal information and avatar.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src="/diverse-avatars.png" alt="Profile avatar" />
              <AvatarFallback>AM</AvatarFallback>
            </Avatar>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                Change photo
              </Button>
              <Button variant="ghost" size="sm">
                Remove
              </Button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="firstName">First name</Label>
              <Input id="firstName" defaultValue="Alex" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last name</Label>
              <Input id="lastName" defaultValue="Morgan" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue="alex.morgan@example.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <Input id="role" defaultValue="Research Lead" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Workspace</CardTitle>
          <CardDescription>Settings that apply to your entire team.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="workspace">Workspace name</Label>
            <Input id="workspace" defaultValue="Survly Team" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="domain">Workspace URL</Label>
            <Input id="domain" defaultValue="survly.app/team" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>Choose what you want to be notified about.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-1">
          {notificationPrefs.map((pref, i) => (
            <div key={pref.id}>
              {i > 0 ? <Separator className="my-1" /> : null}
              <div className="flex items-center justify-between gap-4 py-3">
                <div className="space-y-0.5">
                  <Label htmlFor={pref.id} className="cursor-pointer">
                    {pref.label}
                  </Label>
                  <p className="text-sm text-muted-foreground text-pretty">{pref.description}</p>
                </div>
                <Switch
                  id={pref.id}
                  checked={prefs[pref.id]}
                  onCheckedChange={(v) => setPrefs((prev) => ({ ...prev, [pref.id]: v }))}
                />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="flex justify-end gap-2">
        <Button variant="outline">Cancel</Button>
        <Button>Save changes</Button>
      </div>
    </>
  )
}
