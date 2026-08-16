import './Toast.css'
import ProductsContext from '../Contexts/ProductsContext'
import { useContext } from 'react'

export default function Toast() {

  const contextData = useContext(ProductsContext)

  return (
    <div className='toast-container position-fixed bottom-0 me=4 end-0 mb=4'>
        <div className={`${contextData.isShowToast ? 'show' : ''} toast align-items-center text-white bg-primary`} >  {/*add show class*/}
            <div dir="rtl" className="d-flex justify-content-between align-items-center">
                <button type="button" className="btn-close btn-close-white" onClick={() => contextData.setIsShowToast(false)} data-bs-dismiss="toast" aria-label="Close"></button>
                <div className="toast-body">محصول با موفقیت اضافه شد</div>
            </div>
        </div>
    </div>
  )
}
