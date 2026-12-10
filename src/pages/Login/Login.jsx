import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { login } from '../../services/authService'
import { assets } from '../../assets/assets'

const Login = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState({ email: "", password: "" });

    const onChangeHandler = (event) => {
        const { name, value } = event.target;
        setData(prev => ({ ...prev, [name]: value }));
    }

    const onSubmitHandler = async (event) => {
        event.preventDefault();
        setLoading(true);
        try {
            const response = await login(data);
            localStorage.setItem('token', response.data.token);
            navigate('/');
        } catch (error) {
            if (error.response?.status === 401) {
                toast.error('Invalid email or password.');
            } else {
                toast.error('Unable to login. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="container">
            <div className="row">
                <div className="col-sm-9 col-md-7 col-lg-5 mx-auto">
                    <div className="card border-0 shadow rounded-3 my-5">
                        <div className="card-body p-4 p-sm-5">
                            <div className="text-center mb-3">
                                <img src={assets.logo} alt="" height={56} width={56} />
                            </div>
                            <h5 className="card-title text-center mb-4 fw-light fs-5">Admin Sign In</h5>
                            <form onSubmit={onSubmitHandler}>
                                <div className="form-floating mb-3">
                                    <input type="email" className="form-control" id="email" placeholder="name@example.com"
                                        name="email" onChange={onChangeHandler} value={data.email} required />
                                    <label htmlFor="email">Email address</label>
                                </div>
                                <div className="form-floating mb-3">
                                    <input type="password" className="form-control" id="password" placeholder="Password"
                                        name="password" onChange={onChangeHandler} value={data.password} required />
                                    <label htmlFor="password">Password</label>
                                </div>
                                <div className="d-grid">
                                    <button className="btn btn-primary text-uppercase" type="submit" disabled={loading}>
                                        {loading ? 'Signing in...' : 'Sign in'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login