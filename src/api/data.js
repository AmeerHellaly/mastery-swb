const baseUrl = 'https://jsonplaceholder.typicode.com/todos'

export const getData = async () => {
  try {
    const response = await fetch(baseUrl)
    const data = await response.json()

    return {
      status: response.status,
      data
    }
  } catch {
    return {
      status: 500,
      data: null
    }
  }
}

export const getDataById = async (id) => {
  try {
    const response = await fetch(`${baseUrl}/${id}`)
    const data = await response.json()

    return {
      status: response.status,
      data
    }
  } catch {
    return {
      status: 500,
      data: null
    }
  }
}

export const addData = async (data) => {
  try {
    const response = await fetch(baseUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })

    const result = await response.json()

    return {
      status: response.status,
      data: result
    }
  } catch {
    return {
      status: 500,
      data: null
    }
  }
}


export const deleteData = async (id) => {
  try {
    const response = await fetch(`${baseUrl}/${id}`, {
      method: 'DELETE'
    })

    return {
      status: response.status,
      success: response.ok
    }
  } catch {
    return {
      status: 500,
      success: false
    }
  }
}
