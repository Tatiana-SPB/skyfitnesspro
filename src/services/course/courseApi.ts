import axios from "axios"
import { BASE_URL } from "../constants"
import { courseType } from "@/sharedTypes/sharedTypes"

export const getallCourses = async () : Promise<courseType[]> => {
    return await axios(BASE_URL + '/courses').then((res) => {
       return res.data
    })
}