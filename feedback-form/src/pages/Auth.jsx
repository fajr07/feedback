import React from 'react'
import { Button, Form } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'


function Auth() {
    return (
        <div className="d-flex align-items-center flex-column bg-black">
            <h1 style={{ fontSize: '80px' }} className='fw-bolder text-light'><i class="fa-solid fa-list-check me-2"></i>FeedBack Form</h1>
            <h4 className='text-light fw-bolder'>
                {/* {
                    isRegisterForm ? 'Sign-up to your Account' : 'Login to your Account'
                } */}
            </h4>
            <Form className='text-light w-50'>
                {/* {
                    isRegisterForm && */}
                    <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                        <Form.Control type="text" placeholder="Enter your Username" 
                        // onChange={e => setUserData({ ...userData, username: e.target.value })} value={userData.username} 
                        />
                    </Form.Group>
                {/* } */}
                <Form.Group className="mb-3" controlId="exampleForm.ControlInput2">
                    <Form.Control type="email" placeholder="Enter your E-mail" 
                    // onChange={e => setUserData({ ...userData, email: e.target.value })} value={userData.email}
                     />
                </Form.Group>
                <Form.Group className="mb-3" controlId="exampleForm.ControlInput3">
                    <Form.Control type="password" placeholder="Enter your Password" 
                    // onChange={e => setUserData({ ...userData, password: e.target.value })} value={userData.password} 
                    />
                </Form.Group>
                {/* { */}
                    isRegisterForm ? 
                    <div className="mt-3">
                        <Button className='btn  btn-warning'>Register</Button>
                        <p>Already have an Account? click here to <Link to={'/login'} style={{ textDecoration: 'none', color: 'blue' }}>Login</Link></p>
                    </div> : <div className="mt-3">
                        <Button className='btn btn-success'>Login</Button>
                        <p>new user click here to <Link to={'/register'} style={{ textDecoration: "none", color: 'red' }}>Register</Link></p>
                    </div>
                {/* } */}
            </Form>
        </div>
    )
}

export default Auth
