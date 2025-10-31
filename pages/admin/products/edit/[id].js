import Head from 'next/head'
import AdminLayout from '../../../components/admin/AdminLayout'
import { useState, useEffect } from 'react'
import { getProductById, updateProduct, getCategories, createCategory } from '../../../utils/supabaseService'
import { useRouter } from 'next/router'
import { FaArrowLeft } from 'react-icons/fa'

const EditProduct = () => {
  const router = useRouter()
  const { id } = router.query
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    image: '',
    rating: 0,
    features: ['']
  })
  
  const [categories, setCategories] = useState([])
  const [newCategory, setNewCategory] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [initialLoading, setInitialLoading] = useState(true)

  useEffect(() => {
    if (id) {
      fetchProduct()
      fetchCategories()
    }
  }, [id])

  const fetchProduct = async () => {
    try {
      setInitialLoading(true)
      const product = await getProductById(id)
      setFormData({
        ...product,
        price: product.price.toString(),
        rating: product.rating ? product.rating.toString() : '0',
        features: product.features || ['']
      })
    } catch (error) {
      console.error('Error fetching product:', error)
      setError('Failed to load product')
    } finally {
      setInitialLoading(false)
    }
  }

  const fetchCategories = async () => {
    try {
      const data = await getCategories()
      setCategories(data)
    } catch (error) {
      console.error('Error fetching categories:', error)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleFeatureChange = (index, value) => {
    const newFeatures = [...formData.features]
    newFeatures[index] = value
    setFormData(prev => ({
      ...prev,
      features: newFeatures
    }))
  }

  const addFeature = () => {
    setFormData(prev => ({
      ...prev,
      features: [...prev.features, '']
    }))
  }

  const removeFeature = (index) => {
    if (formData.features.length > 1) {
      const newFeatures = formData.features.filter((_, i) => i !== index)
      setFormData(prev => ({
        ...prev,
        features: newFeatures
      }))
    }
  }

  const handleAddCategory = async () => {
    if (!newCategory.trim()) return
    
    try {
      const newCategoryObj = await createCategory(newCategory.trim())
      setCategories(prev => [...prev, newCategoryObj])
      setFormData(prev => ({ ...prev, category: newCategoryObj.name }))
      setNewCategory('')
    } catch (error) {
      console.error('Error creating category:', error)
      setError('Failed to create category')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      // Convert price to number
      const productData = {
        ...formData,
        price: parseFloat(formData.price),
        rating: parseFloat(formData.rating) || 0
      }

      await updateProduct(id, productData)
      router.push('/admin/products')
    } catch (error) {
      console.error('Error updating product:', error)
      setError('Failed to update product')
    } finally {
      setLoading(false)
    }
  }

  if (initialLoading) {
    return (
      <AdminLayout>
        <div className="text-center py-12">
          <p>Loading product...</p>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <Head>
        <title>Edit Product | E-Shop Admin</title>
        <meta name="description" content="Edit product information" />
      </Head>

      <div className="mb-8">
        <button 
          onClick={() => router.back()}
          className="flex items-center text-blue-600 hover:underline mb-6"
        >
          <FaArrowLeft className="mr-2" /> Back to Products
        </button>
        <h1 className="text-3xl font-bold text-gray-800">Edit Product</h1>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-gray-700 mb-2" htmlFor="name">Product Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-lg"
              placeholder="Enter product name"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2" htmlFor="price">Price *</label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
              min="0"
              step="0.01"
              className="w-full p-3 border border-gray-300 rounded-lg"
              placeholder="0.00"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2" htmlFor="category">Category *</label>
            <div className="flex">
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full p-3 border border-gray-300 rounded-lg"
              >
                <option value="">Select a category</option>
                {categories.map(category => (
                  <option key={category.id} value={category.name}>{category.name}</option>
                ))}
              </select>
              <input
                type="text"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="ml-2 p-3 border border-gray-300 rounded-lg w-1/3"
                placeholder="New category"
              />
              <button
                type="button"
                onClick={handleAddCategory}
                className="ml-2 bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition duration-300"
              >
                Add
              </button>
            </div>
          </div>

          <div>
            <label className="block text-gray-700 mb-2" htmlFor="image">Image URL</label>
            <input
              type="text"
              id="image"
              name="image"
              value={formData.image}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg"
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2" htmlFor="rating">Rating</label>
            <input
              type="number"
              id="rating"
              name="rating"
              value={formData.rating}
              onChange={handleChange}
              min="0"
              max="5"
              step="0.1"
              className="w-full p-3 border border-gray-300 rounded-lg"
              placeholder="0.0"
            />
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 mb-2" htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows="4"
            className="w-full p-3 border border-gray-300 rounded-lg"
            placeholder="Enter product description"
          ></textarea>
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 mb-2">Features</label>
          {formData.features.map((feature, index) => (
            <div key={index} className="flex items-center mb-2">
              <input
                type="text"
                value={feature}
                onChange={(e) => handleFeatureChange(index, e.target.value)}
                className="flex-1 p-3 border border-gray-300 rounded-lg"
                placeholder={`Feature ${index + 1}`}
              />
              {formData.features.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeFeature(index)}
                  className="ml-2 bg-red-600 text-white p-3 rounded-lg hover:bg-red-700 transition duration-300"
                >
                  Remove
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={addFeature}
            className="mt-2 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition duration-300"
          >
            Add Feature
          </button>
        </div>

        <div className="flex space-x-4">
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition duration-300 disabled:opacity-50"
          >
            {loading ? 'Updating...' : 'Update Product'}
          </button>
          <button
            type="button"
            onClick={() => router.push('/admin/products')}
            className="bg-gray-300 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-400 transition duration-300"
          >
            Cancel
          </button>
        </div>
      </form>
    </AdminLayout>
  )
}

export default EditProduct