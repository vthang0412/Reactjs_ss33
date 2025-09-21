import type { Action } from "../../interface/interface"
const initalState ={noca:""}
export const ReducerNotication = (state=initalState,action:Action)=>{
    switch(action.type){
        case "nocaADD":
            return {noca:"Thêm vào giỏ hàng thành công"}
        case "nocaDELETE":
            return {noca: "Xóa giỏ hàng thành công"}
        default:
            return state
            
    }
}