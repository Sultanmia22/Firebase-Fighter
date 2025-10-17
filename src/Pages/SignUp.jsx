import { createUserWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react';
import { Link } from 'react-router';
import { auth } from '../Firebase/Firebase.config';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { toast } from 'react-toastify';

const SignUp = () => {
    //! password show/hidden 
    const [showPass, setShowPass] = useState(false)



    const handleSingUp = (event) => {
        event.preventDefault()

        const email = event.target.email.value;

        const password = event.target.password.value;

        console.log({ email, password });

        //! handle client error 
        const PassRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).{8,}$/
        if(!PassRegex.test(password)){
            toast.error('"Password must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, and one number."')
            return
        }

        //! Auth section 
        createUserWithEmailAndPassword(auth, email, password)
            .then(result => {
                const users = result
                console.log(users);
                event.target.reset()
                toast.success('Your Account Created Successfully')
                
            })
            .catch(error => {
                const errorMsg = error.message;
                console.log(errorMsg);
                toast.error(errorMsg)
            })
    }

    const handleShowPass = (event) => {
        event.preventDefault()
        setShowPass(!showPass)
    }

    console.log(showPass);


 

    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="hero-content  flex-col-reverse lg:flex-row-reverse">

                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                    <div className="card-body">
                        <form onSubmit={handleSingUp}>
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
                                    <button onClick={ handleShowPass} className=' absolute top-[13px] right-6 '>
                                        {
                                            showPass ? <FaEyeSlash/> : <FaEye/>
                                        }
                                    </button>
                                     <div><p>Password must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, and one number</p></div>
                                </div>

                                <button className="btn btn-neutral mt-4">Sing Up</button>
                            </fieldset>
                        </form>
                        <p>Alrady Have a Account ? <Link className='font-semibold text-purple-800' to='/signIn'>Sing In</Link></p>
                    </div>
                </div>

                <div className="text-center lg:text-left">
                    <h1 className="text-5xl font-bold">Create Your Account</h1>
                    <p className="py-6 text-start">
                        Provident cupiditate voluptatem et in.   Quaerat fugiat ut  assumenda excepturi
                        exercitationemquasi.  In deleniti eaque aut repudiandae et a id nisi.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SignUp;