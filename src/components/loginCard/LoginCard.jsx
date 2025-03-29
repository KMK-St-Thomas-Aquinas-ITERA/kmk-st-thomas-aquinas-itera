import Image from 'next/image';
import { useState } from 'react'

function LoginCard({ emailPasswordSignIn }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = () => {
        emailPasswordSignIn(email, password);
    }

    return (
        <div className='flex flex-col w-full md:w-auto h-full items-center justify-center'>
            {/* LOGO KMK */}
            <div className="flex items-center gap-3 mb-3">
              <Image className="w-auto md:w-28" src="/logokmk.png" width={70} height={70} alt="Logo KMK"/>
              <div className='w-auto'>
                <p className="font-rubik text-base md:text-2xl font-bold text-[#261A00]">KMK St. Thomas Aquinas</p>
                <hr className="h-0.5 bg-[#FC696D] border-0" />
                <p className="font-rubik text-base md:text-2xl font-bold text-[#261A00]">Institut Teknologi Sumatera</p>
              </div>
            </div>

            {/* LOGIN CARD */}
            <div className="max-w-xl w-full md:w-96 rounded-xl bg-gradient-to-br from-amber-50 to-amber-200 outline outline-[#795900] outline-1 flex flex-col items-center pt-3 pb-5 px-3">
                <h1 className="font-bold font-poppins text-xl md:text-2xl underline">Admin Area</h1>
                <h2 className="font-medium font-poppins text-xl md:text-lg">Silahkan login</h2>

                <div className="mt-3 sm:mx-auto sm:w-full sm:max-w-sm">
                    <div className="space-y-2">
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium leading-6 text-gray-900">Email address</label>
                            <div className="mt-2">
                                <input id="email" name="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required className="block w-full p-2 rounded-md border-0 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6" />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium leading-6 text-gray-900">Password</label>
                            <div className="mt-2">
                                <input id="password" name="password" type="password" onChange={(e) => setPassword(e.target.value)} value={password} autoComplete="current-password" required className="block w-full p-2 rounded-md border-0 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6" />
                            </div>
                        </div>

                        <div>
                            <button onClick={handleSubmit} className="flex w-full mt-8 justify-center rounded-md bg-gradient-to-br from-amber-300 to-amber-500 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-xl ring-1 ring-black/50">Login</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LoginCard