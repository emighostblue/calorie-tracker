import { useState, useEffect } from "react"
import { categories } from "../data/categories.ts"
import type { Dispatch } from "react"
import type { Activity } from "../types/index.ts"
import type { ActivityActions, ActivityState } from "../reducers/activity-reducer.ts"
import { v4 as uuidv4 } from "uuid"

type FormProps = {
    dispatch: Dispatch<ActivityActions>
    state: ActivityState
}

export default function Form({ dispatch, state }: FormProps) {



    const initialState: Activity = {
        id: uuidv4(),
        category: 2,
        name: '',
        calories: 0
    }
    const [activity, setActivity] = useState<Activity>(initialState)

    useEffect(() => {
        if (state.activeId) {
            const selectedActivity = state.activities.filter(stateActivity => stateActivity.id === state.activeId)[0]

            setActivity(selectedActivity)

        }
    }, [state.activeId])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLSelectElement>) => {
        // switch(e.target.id){
        //     case "category":
        //         console.log(`Modificando cateogria`)
        //         setActivity({...activity, category: e.target.value})
        //         break
        //     case "activity":
        //         setActivity({...activity, name: e.target.value})
        //         console.log(`Modificando actividad`)
        //         break
        //     case "calories":
        //         console.log(`Modificando calorias`)
        //         setActivity({...activity, calories: e.target.value})
        //         break
        // }
        const isNumber = ['category', 'calories'].includes(e.target.id)

        setActivity({ ...activity, [e.target.id]: (isNumber) ? +e.target.value : e.target.value })
    }

    const isValidActivity = () => {
        const { name, calories } = activity
        return name.trim() !== "" && calories > 0
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (state.activeId === "") {
            console.log(`en a`)
            //No hay ID activo
            dispatch({
                type: 'save-activity',
                payload: { newActivity: activity }
            });
            
        }
        else {
            dispatch({
                type: 'edit-activity',
                payload: { newActivity: activity }
            });
        }
        setActivity({
                ...initialState,
                id: uuidv4()
            })
    }

    return (
        <form onSubmit={(e) => handleSubmit(e)} className="space-y-5 bg-white shadow p-10 rounded-lg">
            {/* Categoría */}
            <div className="grid grid-cols-1 gap-3">
                <label htmlFor="category" className="font-bold">Categoría: </label>
                <select
                    name=""
                    id="category"
                    className="border border-slate-300 p-2 rounded-lg"
                    value={activity.category}
                    onChange={(e) => handleChange(e)}
                >
                    {categories.map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                </select>
            </div>

            {/* Actividad */}
            <div className="grid grid-cols-1 gap-3">
                <label htmlFor="name" className="font-bold">{(activity.category === 1) ? "Alimentos" : "Actividad/Ejercicio"}: </label>
                <input
                    id="name"
                    type="text"
                    className="border border-slate-300 p-2 rounded-lg "
                    placeholder={(activity.category === 1) ? "Ej. Jugo de Naranja, Atún" : "Ej. Caminar, Andar en Bicicleta"}
                    value={activity.name}
                    onChange={(e) => handleChange(e)}
                />
            </div>

            {/* Calorías */}
            <div className="grid grid-cols-1 gap-3">
                <label htmlFor="calories" className="font-bold">Calorías: </label>
                <input
                    id="calories"
                    type="number"
                    className="border border-slate-300 p-2 rounded-lg "
                    placeholder="Ej. 500"
                    value={activity.calories}
                    onChange={(e) => handleChange(e)}
                />
            </div>

            <input
                type="submit"
                className="bg-gray-800 hover:bg-gray-900 w-full p-2 font-bold text-white rounded-lg uppercase cursor-pointer disabled:opacity-10"
                value={(activity.category === 1) ? "Guardar Comida" : "Guardar Ejercicio"}
                disabled={!isValidActivity()}
            />


        </form>
    )
}
