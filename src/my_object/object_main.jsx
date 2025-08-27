// Import the useState hook from React
import { useState } from "react"

// Import global styles from the parent directory
import '../index.css'

// Main functional component
export default function NewObject() {

    // useState to store individual product details (id, price, quantity)
    const [detail, setDetail] = useState({
        id: "",
        price: "",
        quantity: ""
    })

    // useState to store the list of all saved products
    const [product, setProduct] = useState([])

    // Handle input change for 'id'
    // React passes a SyntheticEvent to the handler.
    // It's a wrapper around the native browser event, providing a consistent API across all browsers.
    // event.target.value gives the current value of the input field.
    const idhandle = (event) => {
        setDetail({
            ...detail, // spread existing fields
            id: event.target.value // update only 'id'
        })
    }

    // Handle input change for 'price'
    const pricehandle = (event) => {
        setDetail({
            ...detail,
            price: event.target.value
        })
    }

    // Handle input change for 'quantity'
    const quantityhandle = (event) => {
        setDetail({
            ...detail,
            quantity: event.target.value
        })
    }

    // Save the current product detail to the product list
    const saveDetails = () => {
        // Add the current 'detail' object to the 'product' array
        setProduct([...product, detail])

        // Reset the form fields after saving
        setDetail({ id: '', price: '', quantity: "" })
    }

    // JSX return block to render UI
    return (
        <>
            {/* Input Form Section */}
            <div className="detail">
                <h1>Enter Your Details</h1>

                {/* Input fields container */}
                <div className="input_fields">
                <label >Enetr Product id <input type="text" onChange={idhandle} value={detail.id} />
                    </label>
                <label >Enetr Product price <input type="text" onChange={pricehandle} 
                value={detail.price} />
                    </label>
                <label >Enetr Product quantity <input type="text" onChange={quantityhandle} 
                value={detail.quantity} /></label>
                </div>

                {/* Button to save details */}
                <button onClick={saveDetails}>Save Details</button>
            </div>

            {/* Display Section for saved products */}
            <div className='show-detail-card'>
                {
                    // Map over the product array and display each product
                    product.map((data, index) => (
                        <div className="card" key={index}>
                            <div>
                                <h1 className="main">Product {index + 1}</h1>
                                <h2>Product ID: {data.id}</h2>
                                <h2>Product Price: {data.price}</h2>
                                <h2>Product Quantity: {data.quantity}</h2>
                            </div>
                        </div>
                    ))
                }
            </div>
        </>
    )
}
