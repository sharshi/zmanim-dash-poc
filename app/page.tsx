"use client"

import { useState, useEffect } from "react"
import { ZipcodeForm } from "@/components/zipcode-form"
import { ZmanimDisplay } from "@/components/zmanim-display"
import { SunPosition } from "@/components/sun-position"
import { getZmanim } from "@/lib/get-zmanim"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Cookies from "js-cookie"

export default function ZmanimDashboard() {
  const [zmanim, setZmanim] = useState(null)
  const [loading, setLoading] = useState(false)
  const [location, setLocation] = useState("")
  const [savedZipcode, setSavedZipcode] = useState("")

  // Check for saved zipcode on component mount
  useEffect(() => {
    const zipcode = Cookies.get("zmanim-zipcode")
    if (zipcode) {
      setSavedZipcode(zipcode)
      handleZipcodeSubmit(zipcode)
    }
  }, [])

  const handleZipcodeSubmit = async (zipcode: string) => {
    setLoading(true)
    try {
      const data = await getZmanim(zipcode)
      setZmanim(data)
      setLocation(data.location)

      // Save zipcode to cookie (expires in 365 days)
      Cookies.set("zmanim-zipcode", zipcode, { expires: 365 })
      setSavedZipcode(zipcode)
    } catch (error) {
      console.error("Error fetching zmanim:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold text-center mb-8">Zmanim Dashboard POC</h1>
      <p>⚠️ 100% vibe coded ⚠️</p>
      <div className="max-w-md mx-auto mb-8">
        <ZipcodeForm onSubmit={handleZipcodeSubmit} isLoading={loading} savedZipcode={savedZipcode} />
      </div>

      {zmanim ? (
        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Zmanim for {location}</CardTitle>
              <CardDescription>
                {new Date().toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              {/* Sun Position Visualization */}
              <div className="border rounded-lg p-4 bg-card">
                <SunPosition zmanim={zmanim} />
              </div>

              {/* Zmanim Table */}
              <div>
                <h3 className="text-lg font-medium mb-4">Detailed Zmanim</h3>
                <ZmanimDisplay zmanim={zmanim} />
              </div>
            </CardContent>
          </Card>
        </div>
      ) : (
        <Card className="max-w-md mx-auto">
          <CardHeader>
            <CardTitle>Welcome to Zmanim Dashboard</CardTitle>
            <CardDescription>
              {savedZipcode
                ? "Loading zmanim for your saved location..."
                : "Enter your zipcode above to see today's zmanim and sun position"}
            </CardDescription>
          </CardHeader>
        </Card>
      )}
    </div>
  )
}
