"use server"

import { GeoLocation, Zmanim, HDate } from "@hebcal/core"

export async function getZmanim(zipcode: string) {
  try {
    // First, get location data from zipcode
    const geoResponse = await fetch(`https://api.zippopotam.us/us/${zipcode}`)

    if (!geoResponse.ok) {
      throw new Error("Invalid zipcode or location not found")
    }

    const geoData = await geoResponse.json()
    const place = geoData.places[0]

    const latitude = Number.parseFloat(place.latitude)
    const longitude = Number.parseFloat(place.longitude)
    const locationName = `${place["place name"]}, ${geoData.state}`

    // Get today's date
    const today = new Date()

    // Determine timezone from location (simplified approach)
    // In a production app, you would use a more accurate timezone lookup
    const tzid = getTimezoneFromCoordinates(longitude)

    // Create GeoLocation object
    const gloc = new GeoLocation(locationName, latitude, longitude, 0, tzid)

    // Create Zmanim object
    const zmanim = new Zmanim(gloc, today, false)

    // Get Hebrew date
    const hdate = new HDate(today)
    const hebrewDate = hdate.toString()

    // Remove parsha calculation and just return null
    const parsha = null

    // Calculate all the zmanim
    const sunrise = zmanim.sunrise()
    const sunset = zmanim.sunset()
    const chatzot = zmanim.chatzot()
    const alotHashachar = zmanim.alotHaShachar()
    const misheyakir = zmanim.misheyakir()
    const sofZmanShma = zmanim.sofZmanShma()
    const sofZmanTfilla = zmanim.sofZmanTfilla()
    const minchaGedola = zmanim.minchaGedola()
    const minchaKetana = zmanim.minchaKetana()
    const plagHamincha = zmanim.plagHaMincha()
    const tzeit = zmanim.tzeit()

    // Calculate tzeit taanit (20 minutes after sunset)
    const tzeitTaanit = new Date(sunset.getTime() + 20 * 60 * 1000)

    // Format all times with timezone
    const formatTime = (date) => Zmanim.formatISOWithTimeZone(tzid, date)

    return {
      location: locationName,
      hebrewDate,
      parsha,
      alotHashachar: formatTime(alotHashachar),
      misheyakir: formatTime(misheyakir),
      sunrise: formatTime(sunrise),
      sofZmanShma: formatTime(sofZmanShma),
      sofZmanTfilla: formatTime(sofZmanTfilla),
      chatzot: formatTime(chatzot),
      minchaGedola: formatTime(minchaGedola),
      minchaKetana: formatTime(minchaKetana),
      plagHamincha: formatTime(plagHamincha),
      sunset: formatTime(sunset),
      tzeit: formatTime(tzeit),
      tzeitTaanit: formatTime(tzeitTaanit),
    }
  } catch (error) {
    console.error("Error in getZmanim:", error)
    throw new Error("Failed to calculate zmanim: " + error.message)
  }
}

// Simple function to estimate timezone from longitude
// This is a simplified approach - in production you would use a more accurate method
function getTimezoneFromCoordinates(longitude: number): string {
  // Very rough estimation of US timezones based on longitude
  if (longitude < -123) return "America/Los_Angeles" // Pacific
  if (longitude < -104) return "America/Denver" // Mountain
  if (longitude < -87) return "America/Chicago" // Central
  if (longitude < -67) return "America/New_York" // Eastern
  return "America/New_York" // Default to Eastern
}
