import { useEffect, useState } from "react";
import ServiceItem from "./ServiceItem";
import axios from "axios";
import { API_URL } from "./backend-url";

function ServiceItemList() {
    let [services, setServices] = useState([]); 
    //useEffect hook: 2nd argument is a list of variables that make useEffect to execute the callback
    // when they are changed
    useEffect(()=>{
        let URL = `${API_URL}/services`;
        axios.get(URL)
        .then((res) => setServices(res.data))
        .catch((err) => console.log(err));
    },[]);
    return (
        <div className="container-fluid row g-4">
            {
                services.map((service: any)=><ServiceItem key = {service.id} item = {service} />)
            }
        </div>
    )
}
export default ServiceItemList;