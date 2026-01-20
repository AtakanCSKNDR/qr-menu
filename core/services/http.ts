import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse } from 'axios'

class HttpService {
  private instance: AxiosInstance | null = null

  private getInstance(): AxiosInstance {
    if (!this.instance) {
      const config = useRuntimeConfig()

      this.instance = axios.create({
        baseURL: config.public.apiBase,
        timeout: 30000,
        headers: {
          'Content-Type': 'application/json',
        },
      })

      this.setupInterceptors()
    }

    return this.instance
  }

  private setupInterceptors(): void {
    if (!this.instance) return

    // Request interceptor
    this.instance.interceptors.request.use(
      (config) => {
        // Only access store on client-side
        if (process.client) {
          const authStore = useAuthStore()
          const token = authStore.getToken

          if (token && config.headers) {
            config.headers.Authorization = `Bearer ${token}`
          }
        }

        return config
      },
      (error) => {
        return Promise.reject(error)
      }
    )

    // Response interceptor
    this.instance.interceptors.response.use(
      (response: AxiosResponse) => {
        return response
      },
      (error) => {
        if (error.response) {
          const { status } = error.response

          // Handle 401 Unauthorized (client-side only)
          if (status === 401 && process.client) {
            const authStore = useAuthStore()
            authStore.logout()
            navigateTo('/login')
          }

          // Handle other errors
          return Promise.reject(error)
        }

        return Promise.reject(error)
      }
    )
  }

  public get<T = unknown>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    return this.getInstance().get<T>(url, config)
  }

  public post<T = unknown>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<AxiosResponse<T>> {
    return this.getInstance().post<T>(url, data, config)
  }

  public put<T = unknown>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<AxiosResponse<T>> {
    return this.getInstance().put<T>(url, data, config)
  }

  public patch<T = unknown>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<AxiosResponse<T>> {
    return this.getInstance().patch<T>(url, data, config)
  }

  public delete<T = unknown>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<AxiosResponse<T>> {
    return this.getInstance().delete<T>(url, config)
  }
}

export const httpService = new HttpService()

