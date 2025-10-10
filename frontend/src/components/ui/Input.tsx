import {forwardRef} from 'react'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string
    error?: string
    helperText?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(
    ({className, type, label, error, helperText, id, ...props}, ref) => {
        const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`

        return (
            <div className="space-y-2">
                {label && (
                    <label
                        htmlFor={inputId}
                        className='text-sm font-medium text-gray-700 block'
                    >
                        {label}
                    </label>
                    
                )}
                <input
                    type={type}
                    id={inputId}
                    className={`flex h-11 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent ${error ? 'border-red-500 focus:ring-red-500' : ''} ${className || ''}`}
                    ref={ref}
                    {...props} 
                />
                {error && (
                    <p className="text-sm text-red-600">{error}</p>
                )}
                {helperText && !error && (
                    <p className="text-sm text-gray-500">{helperText}</p>
                )}
            </div>
        )
    }
)

Input.displayName = 'Input'

export default Input;