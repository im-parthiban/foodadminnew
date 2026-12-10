import React, { useEffect, useRef, useState } from 'react'
import { assets } from '../../assets/assets'
import { addFood } from '../../services/foodService'
import { toast } from 'react-toastify'

const emptyForm = {
    name: "",
    description: "",
    price: "",
    category: "Biryani"
};

const AddFood = () => {

    const [image, setImage] = useState(null)
    const [preview, setPreview] = useState(null)
    const [saving, setSaving] = useState(false)
    const [data, setData] = useState(emptyForm);
    const fileInputRef = useRef(null)

    // Create the preview once per selected image, and clean it up afterwards
    useEffect(() => {
        if (!image) {
            setPreview(null)
            return
        }
        const url = URL.createObjectURL(image)
        setPreview(url)
        return () => URL.revokeObjectURL(url)
    }, [image])

    const onChangeHandler = (event) => {
        const { name, value } = event.target;
        setData(prev => ({ ...prev, [name]: value }))
    }

    const onSubmitHandler = async (event) => {
        event.preventDefault();

        if (!image) {
            toast.error("Please select an image!");
            return;
        }

        const price = Number(data.price);
        if (data.price === "" || Number.isNaN(price) || price < 0) {
            toast.error("Please enter a valid price.");
            return;
        }

        setSaving(true);
        try {
            await addFood({ ...data, price }, image);
            toast.success("Food added successfully.");
            setData(emptyForm)
            setImage(null);
            if (fileInputRef.current) fileInputRef.current.value = "";
        }
        catch (error) {
            toast.error('Error adding food.');
        }
        finally {
            setSaving(false);
        }
    }

    return (
        <div className="mx-2 mt-2">
            <div className="row">
                <div className="card col-md-4">
                    <div className="card-body">
                        <h2 className="mb-4">Add Food</h2>
                        <form onSubmit={onSubmitHandler}>
                            <div className="mb-3">
                                <label htmlFor="image" className="form-label" style={{ cursor: 'pointer' }}>
                                    <img src={preview || assets.upload} alt="Upload" width={98}/>
                                </label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="form-control"
                                    id="image"
                                    hidden
                                    ref={fileInputRef}
                                    onChange={(e) => setImage(e.target.files[0] || null)}
                                />
                            </div>

                            <div className="mb-3">
                                <label htmlFor="name" className="form-label">Name</label>
                                <input type="text" className="form-control" id="name" required name='name' onChange={onChangeHandler} value={data.name}/>
                            </div>

                            <div className="mb-3">
                                <label htmlFor="description" className="form-label">Description</label>
                                <textarea className="form-control" id="description" rows="5" name='description' required onChange={onChangeHandler} value={data.description}></textarea>
                            </div>

                            <div className="mb-3">
                                <label htmlFor="category" className="form-label">Category</label>
                                <select name="category" id="category" className='form-control' onChange={onChangeHandler} value={data.category}>
                                    <option value="Biryani">Biryani</option>
                                    <option value="Cake">Cake</option>
                                    <option value="Burger">Burger</option>
                                    <option value="Pizza">Pizza</option>
                                    <option value="Rolls">Rolls</option>
                                    <option value="Salad">Salad</option>
                                    <option value="Ice Cream">Ice cream</option>
                                </select>
                            </div>

                            <div className="mb-3">
                                <label htmlFor="price" className="form-label">Price</label>
                                <input type="number" name='price' id='price' placeholder='&#8377;200' className='form-control' min="0" step="any" required onChange={onChangeHandler} value={data.price}/>
                            </div>

                            <button type="submit" className="btn btn-primary" disabled={saving}>
                                {saving ? 'Saving...' : 'Save'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AddFood