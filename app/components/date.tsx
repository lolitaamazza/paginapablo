import { format } from "date-fns"
import { es } from "date-fns/locale"

interface DateComponentProps {
  dateString: string
}

export function DateComponent({ dateString }: DateComponentProps) {
  return (
    <time dateTime={dateString}>
      {format(new Date(dateString), "d 'de' MMMM, yyyy", { locale: es })}
    </time>
  )
}
