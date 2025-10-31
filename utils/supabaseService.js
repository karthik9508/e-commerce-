import { supabase } from './supabaseClient'
import { getMockProducts, getMockProductById, getMockCategories, isSupabaseConfigured } from './mockDataService'

// Check if Supabase is properly configured
const supabaseAvailable = isSupabaseConfigured();

// Product operations
export const getProducts = async () => {
  if (!supabaseAvailable) {
    return getMockProducts();
  }

  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching products:', error)
      throw error
    }

    return data || []
  } catch (error) {
    console.error('Error in getProducts:', error)
    return []
  }
}

export const getProductById = async (id) => {
  if (!supabaseAvailable) {
    return getMockProductById(id);
  }

  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single()

    if (error) {
      console.error('Error fetching product:', error)
      throw error
    }

    return data
  } catch (error) {
    console.error('Error in getProductById:', error)
    throw error
  }
}

export const createProduct = async (productData) => {
  if (!supabaseAvailable) {
    throw new Error('Supabase is not configured. Product creation is not available in demo mode.');
  }

  try {
    const { data, error } = await supabase
      .from('products')
      .insert([productData])
      .select()

    if (error) {
      console.error('Error creating product:', error)
      throw error
    }

    return data[0]
  } catch (error) {
    console.error('Error in createProduct:', error)
    throw error
  }
}

export const updateProduct = async (id, productData) => {
  if (!supabaseAvailable) {
    throw new Error('Supabase is not configured. Product update is not available in demo mode.');
  }

  try {
    const { data, error } = await supabase
      .from('products')
      .update(productData)
      .eq('id', id)
      .select()

    if (error) {
      console.error('Error updating product:', error)
      throw error
    }

    return data[0]
  } catch (error) {
    console.error('Error in updateProduct:', error)
    throw error
  }
}

export const deleteProduct = async (id) => {
  if (!supabaseAvailable) {
    throw new Error('Supabase is not configured. Product deletion is not available in demo mode.');
  }

  try {
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id)

    if (error) {
      console.error('Error deleting product:', error)
      throw error
    }

    return true
  } catch (error) {
    console.error('Error in deleteProduct:', error)
    throw error
  }
}

// Category operations
export const getCategories = async () => {
  if (!supabaseAvailable) {
    return getMockCategories();
  }

  try {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('name')

    if (error) {
      console.error('Error fetching categories:', error)
      throw error
    }

    return data || []
  } catch (error) {
    console.error('Error in getCategories:', error)
    return []
  }
}

export const createCategory = async (categoryName) => {
  if (!supabaseAvailable) {
    throw new Error('Supabase is not configured. Category creation is not available in demo mode.');
  }

  try {
    const { data, error } = await supabase
      .from('categories')
      .insert([{ name: categoryName }])
      .select()

    if (error) {
      console.error('Error creating category:', error)
      throw error
    }

    return data[0]
  } catch (error) {
    console.error('Error in createCategory:', error)
    throw error
  }
}