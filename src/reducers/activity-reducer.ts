import type { Activity } from "../types"

export type ActivityActions = 
{ type: 'save-activity', payload: {newActivity: Activity } } |
{ type: 'edit-activity', payload: {newActivity: Activity } } |
{ type: 'delete-activity', payload: {newActivity: Activity } } |
{ type: 'set-activeId', payload: {id: Activity["id"] } } |
{ type: 'reset-app'} 


export type ActivityState = {
    activities: Activity[]
    activeId: Activity["id"]
}
const localSotrageActivities = (): Activity[] => {
    const activities = localStorage.getItem(`activities`)
    return activities ? JSON.parse(activities) : []
}
export const initialState : ActivityState = {
    activities: localSotrageActivities(),
    activeId: ''
}

export const activityReducer = (
    state: ActivityState = initialState,
    action: ActivityActions
) => {

    switch(action.type){
        case "save-activity":
            // Lógica para actualizar el state
            
            return {
                ...state,
                activities: [...state.activities, action.payload.newActivity]
            }
        case "edit-activity":
            const newActivities = state.activities.map(act => {
                if(act.id === action.payload.newActivity.id){
                    return action.payload.newActivity
                }
                else{
                    return act
                }
            })
            return {
                ...state,
                activities: newActivities,
                activeId: ''
            }
        case "delete-activity":
            const newActivitiesD = state.activities.filter(act => {
                if ( act.id !== action.payload.newActivity.id){
                    return act
                }
            } )
            return {
                ...state,
                activities: newActivitiesD
            }
        case "set-activeId":
            console.log(state.activeId)
            return {
                ...state,
                activeId: action.payload.id
            }
        case "reset-app":
            return {
                activities: [],
                activeId: ""
            }
    }
    return state
}