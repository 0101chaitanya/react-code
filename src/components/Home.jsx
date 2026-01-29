import React, { useEffect, useState } from 'react'
import axios from "axios";

export default function Home() {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);


    async function loadDoctors() {
        let res = await axios.get("https://doc-back.onrender.com/doctors");
        console.log(res.data)
        setDoctors(res.data)
        setLoading(false)
    }

    useEffect(() => {
        loadDoctors();
    }, []);

    return (
        <div>
            {
                loading ? (<p>Loading</p>) : (
                    <div className="container">
                        <h2 className="mt-3">Doctors</h2>
                        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3">
                            {
                                doctors.map((doctor) => (<div key={doctor.id}>
                                    <div className="col">
                                        <div className="card h-100">
                                            <div className="card-body">
                                                <h3 className="card-title">
                                                    {doctor.specialization}
                                                </h3>
                                                <p className="card-text">Name: {doctor.name}</p>
                                                <p className="card-text">Salary: {doctor.salary}</p>
                                                <p className="card-text">Age: {doctor.age}</p>
                                                <p className="card-text">Gender: {doctor.gender}</p>
                                                <p className="card-text">Gender wars: {doctor.gender} lel-</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>)
                                )
                            }
                        </div>
                    </div>
                )
            }
        </div>
    )
}
