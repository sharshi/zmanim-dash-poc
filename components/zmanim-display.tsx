import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

interface ZmanimDisplayProps {
  zmanim: {
    alotHashachar: string
    misheyakir: string
    sunrise: string
    sofZmanShma: string
    sofZmanTfilla: string
    chatzot: string
    minchaGedola: string
    minchaKetana: string
    plagHamincha: string
    sunset: string
    tzeit: string
    tzeitTaanit: string
    parsha?: string
    hebrewDate?: string
  }
}

export function ZmanimDisplay({ zmanim }: ZmanimDisplayProps) {
  const formatTime = (timeString: string) => {
    if (!timeString) return "N/A"

    const date = new Date(timeString)
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
  }

  return (
    <div className="space-y-4">
      {zmanim.hebrewDate && (
        <div className="flex justify-between items-center mb-4">
          <Badge variant="outline" className="text-sm">
            {zmanim.hebrewDate}
          </Badge>
          {zmanim.parsha && <Badge className="bg-primary">{zmanim.parsha}</Badge>}
        </div>
      )}

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Zman</TableHead>
            <TableHead className="text-right">Time</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className="font-medium">Alot Hashachar (Dawn)</TableCell>
            <TableCell className="text-right">{formatTime(zmanim.alotHashachar)}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">Misheyakir</TableCell>
            <TableCell className="text-right">{formatTime(zmanim.misheyakir)}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">Sunrise (Hanetz)</TableCell>
            <TableCell className="text-right">{formatTime(zmanim.sunrise)}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">Sof Zman Shma</TableCell>
            <TableCell className="text-right">{formatTime(zmanim.sofZmanShma)}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">Sof Zman Tfilla</TableCell>
            <TableCell className="text-right">{formatTime(zmanim.sofZmanTfilla)}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">Chatzot (Midday)</TableCell>
            <TableCell className="text-right">{formatTime(zmanim.chatzot)}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">Mincha Gedola</TableCell>
            <TableCell className="text-right">{formatTime(zmanim.minchaGedola)}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">Mincha Ketana</TableCell>
            <TableCell className="text-right">{formatTime(zmanim.minchaKetana)}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">Plag Hamincha</TableCell>
            <TableCell className="text-right">{formatTime(zmanim.plagHamincha)}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">Sunset (Shkiah)</TableCell>
            <TableCell className="text-right">{formatTime(zmanim.sunset)}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">Tzeit Hakochavim</TableCell>
            <TableCell className="text-right">{formatTime(zmanim.tzeit)}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">Tzeit Taanit</TableCell>
            <TableCell className="text-right">{formatTime(zmanim.tzeitTaanit)}</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  )
}
