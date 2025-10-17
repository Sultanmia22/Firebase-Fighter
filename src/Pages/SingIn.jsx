import { GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import React, { useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';
import { Link } from 'react-router';
import { auth } from '../Firebase/Firebase.config';
import { toast } from 'react-toastify';
const googleProvider = new GoogleAuthProvider
const SingIn = () => {
    const [showPass, setShowPass] = useState(false)

    const [user, setUser] = useState(null)

    const handleSignIn = (event) => {

        event.preventDefault()
        const email = event.target.email.value;
        const password = event.target.password.value;

        signInWithEmailAndPassword(auth, email, password)
            .then((result) => {
                const results = result.user;
                console.log(results);
                toast.success('Sign In Successfully')
                setUser(results)
            })
            .catch(error => {
                const errors = error.message;
                console.log(errors);
                toast.error(errors)
            })

    }


    const handlwShowPass = (event) => {
        event.preventDefault()
        setShowPass(!showPass)
    }

    //! Sign In with Google
    const handleSignInWithGoogle = () => {
        signInWithPopup(auth,googleProvider)
        .then(res => {
            const result = res.user;
            toast.success('Google Sign In Successfully')
            setUser(result)
        })
        console.log('google sign in button clicked');
    }


    //! Sing Out Function here 
    const handleSingOut = () => {
        signOut(auth)
            .then(() => {
                toast.success('Sing Out Successfull')
                setUser(null)
            })
    }

    return (
        <div className="hero bg-base-200 min-h-screen">

            {user ? <div className=''>
                <div className="card bg-primary text-primary-content w-96 px-8">
                    <div className="card-body">
                        <div>
                            <img src={user?.photoURL || 'https://img.freepik.com/free-vector/smiling-young-man-illustration_1308-174669.jpg'} alt="" className='w-20 h-20 mx-auto rounded-full' />
                        </div>
                        <div className='text-center'>
                            <h1 className='text-xl font-bold'> {user?.displayName || 'Sultan Mia'} </h1>
                            <p className='text-semibold'> {user.email} </p>
                        </div>
                    </div>
                    <Link onClick={handleSingOut} className='btn btn-secondary my-4 '>Sign Out</Link>
                </div>
            </div>
                :
                <div className="hero-content flex-col-reverse lg:flex-row-reverse">

                    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                        <div className="card-body">
                            <form onSubmit={handleSignIn}>
                                <fieldset className="fieldset">
                                    <label className="label">Email</label>
                                    <input
                                        type="email"
                                        className="input"
                                        placeholder="Email"
                                        name='email'
                                        required
                                    />
                                    <label className="label">Password</label>
                                    <div className='relative'>
                                        <input
                                            type={showPass ? 'text' : 'password'}
                                            className="input"
                                            placeholder="Password"
                                            name='password'
                                            required
                                        />
                                        <button onClick={handlwShowPass} className=' absolute top-[13px] right-6 ' > {showPass ? <FaEyeSlash /> : <FaEye />} </button>
                                    </div>

                                    <button className="btn btn-neutral mt-4">Sing In</button>
                                    <div className='flex flex-row items-center gap-1 justify-center'>
                                        <div className='w-20 h-[1px] bg-gray-500'></div>
                                        <div><span>Or</span></div>
                                        <div className='w-20 h-[1px] bg-gray-500'></div>
                                    </div>
                                </fieldset>
                            </form>
                            <div className='flex justify-center'>
                                <button onClick={handleSignInWithGoogle} className="btn btn-outline hover:bg-white hover:text-black ">  <span><FcGoogle /></span> Continue with Google</button>
                            </div>
                            <p className='text-center'>You Don't Have a Account ? Please <Link className='font-semibold text-fuchsia-700' to='/signUp'>Sign Up</Link></p>
                        </div>
                    </div>

                    <div className="text-center  lg:text-left">
                        <h1 className="text-5xl font-bold">Sign In now!</h1>
                        <p className="py-6">
                            Provident cupiditate voluptatem et in. Quaerat fugiat ut <br /> assumenda excepturi exercitationem
                            quasi. In deleniti eaque aut repudiandae et a id nisi.
                        </p>
                    </div>
                </div>
            }
        </div>
    );
};

export default SingIn;