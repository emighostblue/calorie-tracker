import React, { useMemo } from "react"
import type { Activity } from "../types/index.ts"
import { categories } from "../data/categories.ts"
import { PencilSquareIcon, TrashIcon } from "@heroicons/react/24/outline"
import type { ActivityActions } from "../reducers/activity-reducer.ts"
import type {ActivityState} from "../reducers/activity-reducer.ts"

type ActivityListProps = {
    activities: Activity[]
    dispatch: React.ActionDispatch<[action: ActivityActions]>
    state: ActivityState
}

export default function ActivityList({ activities, dispatch, state }: ActivityListProps) {
    const activityName = useMemo(() => (category: Activity["category"]) => categories.map(cat => cat.id === category ? cat.name : ""), [activities])

    const areActivities = useMemo(() => state.activities.length > 0 , [state.activities])

    return (
        <>
            <h2 className="text-4xl font-bold text-slate-600 text-center">Comida y Actividades</h2>
            {areActivities ? (activities.map(act => (
                <div key={act.id}
                    className="px-5 py-10 bg-white mt-5 flex justify-between">
                    <div className="space-y-2 relative">
                        <p className={`absolute -top-8 -left-8 px-10 py-2 text-white uppercase font-bold  ${act.category === 1 ? "bg-lime-500" : "bg-orange-500"}`}>
                            {activityName(+act.category)}</p>
                        <p className="text-2xl font-bold pt-5">{act.name}</p>
                        <p className="font-black text-4xl text-lime-500">
                            {act.calories} {''}
                            <span>Calorías</span>
                        </p>
                    </div>

                    <div className="flex gap-5 items-center">
                        <PencilSquareIcon
                            className="h-8 w-8 text-gray-800"
                            onClick={() => dispatch({ type: "set-activeId", payload: { id: act.id } })}
                        />
                        <TrashIcon
                            className="h-8 w-8 text-red-800"
                            onClick={() => dispatch({ type: "delete-activity", payload: { newActivity: act } })}
                        />
                    </div>
                </div>
            ))) : <p className="text-center text-lg mt-5">No hay actividades aun</p>}
            
        </>
    )
}
