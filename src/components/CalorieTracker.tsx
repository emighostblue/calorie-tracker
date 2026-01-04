import { act, useMemo } from "react"
import type { Activity } from "../types"
import CalorieDisplay from "./CalorieDisplay"

type CalorieTrackerProps = {
    activities: Activity[]
}
export default function CalorieTracker({activities} : CalorieTrackerProps) {

    const consumedCalories = useMemo(() => activities.reduce((acumulador, activitie) => {
        if(activitie.category === 1) {
            return +acumulador + activitie.calories
        }
        return acumulador
    }, 0) , [activities])
    
    const burnedCalories = useMemo(() => activities.reduce((acumulador, activitie) => {
        if(activitie.category === 2) {
            return +acumulador + activitie.calories
        }
        return acumulador
    }, 0) , [activities])

    const netCalories = useMemo(() => consumedCalories - burnedCalories, [activities])
  return (
    <>
        <h2 className="text-4xl font-black text-white text-center">Resumen de Calorías</h2>
        
        <div className="flex flex-col items-center md:flex-row md:justify-between gap-5 mt-10">
            
            <CalorieDisplay 
                calories={consumedCalories}
                text="Consumidas"
            />
            <CalorieDisplay 
                calories={burnedCalories}
                text="Quemadas"
            />
            <CalorieDisplay 
                calories={netCalories}
                text="Diferencia"
            />
            

        </div>
    </>
)
}
