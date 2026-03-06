import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getFormattedPrice } from '../utils'

const Checkout = ({cart, setCart}) => {
    const navigate = useNavigate()
    const [formData, setFormData] = useState({})

    const totalPrice = cart ? cart.reduce((acc, ele) => acc+ele.price, 0) : 0

    function handleChange(e){
        setFormData((prev) => ({...prev, [e.target.name]: e.target.value}))
        console.log(e.target.name, e.target.value)
    }

    function handleSubmit(){
        localStorage.setItem('details', JSON.stringify(formData))
        
        navigate('/success')
        setCart("")

    }

    return (
        <div>
            <section className='py-4 px-5'>
                {/* <h1>Checkout</h1> */}
                <div className='d-flex gap-5'>
                    <div className='w-30 p-4 flex-fill'>
                        <h3>Address</h3>
                        <form className='d-flex flex-column p-2'>
                            <label for="name">Enter name</label>
                            <input type="text" name="name" value={formData.name} onChange={handleChange} className='border rounded-md p-2 my-3' id="name" required/>

                            <label for="email">Enter email</label>
                            <input type="email" name="email" value={formData.email} onChange={handleChange} className='border rounded-md p-2 my-3' id="email" required/>

                            <label for="address">Enter full address</label>
                            <input type="address" name="text" value={formData.address} onCanPlay={handleChange} className='border rounded-md p-2 my-3' id="address" required/>

                            <label for="number">Enter Mobile Number</label>
                            <input type="number" name="number" value={formData.number} onChange={handleChange} className='border rounded-md p-2 my-3' id="number" required/>
                        </form>
                    </div>
                    <div className='w-30 p-4 flex-fill'>
                        <h3>Payment Method</h3>
                        <form className='d-flex flex-column gap-4 p-3'>
                            <div>
                                <input type="radio" name="payment" id="credit" className='me-2' value="credit-card" onChange={handleChange}/>
                                <label for='credit'>Credit or Debit Card</label>
                            </div>
                            <div>
                                <input type="radio" name="payment" id="net-banking" className='me-2' value='net-banking' onChange={handleChange}/>
                                <label for='net-banking'>Net Banking</label>
                            </div>
                            <div>
                                <input type="radio" name="payment" id="upi" className='me-2' value='upi' onChange={handleChange}/>
                                <label for='upi'>Scan and Pay with UPI</label>
                            </div>
                            <div>
                                <input type="radio" name="payment" id="other" className='me-2' value='other' onChange={handleChange}/>
                                <label for='other'>Other UPI apps</label>
                            </div>
                            <div>
                                <input type="radio" name="payment" id="emi" className='me-2' value='emi' onChange={handleChange}/>
                                <label for='emi'>EMI</label>
                            </div>
                            <div>
                                <input type="radio" name="payment" id="cash" className='me-2' value='cash' onChange={handleChange}/>
                                <label for='cash'>Cash on Delivery</label>
                            </div>
                        </form>
                    </div>
                    <div className='w-30 p-4 flex-fill'>
                        <h3>Summary</h3>
                        <div className='py-3'>
                            <p>Total Items: {cart.length}</p>
                            <h4>Total Price: {getFormattedPrice(totalPrice)}</h4>
                        </div>

                    </div>
                </div>
            </section>
            <section className='d-flex align-items-center justify-content-center'>
                <Link to='/'><button 
                    className="btn btn-dark mx-3">
                        Cancel
                    </button></Link>
                    <button
                        className="btn btn-danger"
                        onClick={handleSubmit}
                    >
                        Confirm
                    </button>
            </section>


        </div>
    )
}

export default Checkout
