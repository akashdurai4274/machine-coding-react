import React from 'react'
import { Loader } from "lucide-react"


const PageLoader = () => {
    return (
        <div className='fixed inset-0 bg-white bg-opacity-80 z-50 flex items-center justify-center'>
            <div className="text-center">
                <Loader size="large" />
                <p className="mt-4 font-medium">
                    Loading.....
                </p>
            </div>
        </div>
    )
}

export default PageLoader