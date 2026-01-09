import { BiWorld } from "react-icons/bi"
import { FaHammer } from "react-icons/fa6"
import { HiMiniReceiptRefund } from "react-icons/hi2"
import { MdOutlineLocalShipping } from "react-icons/md"

export const FeatureGrid = () => {
    return <div className="flex justify-center">
        <div className="grid grid-cols-2 gap-8 mt-6 mb-16 lg:grid-cols-4 lg:gap-5">
            <div className="flex items-center gap-6">
                <MdOutlineLocalShipping size={40} className="text-slate-600" />
                <div className="space-y-1">
                    <p className="font-semibold">
                        Envio Gratis
                    </p>
                    <p className="text-sm">Recibe tus productos sin costo de envío</p>
                </div>
            </div>
            <div className="flex items-center gap-6">
                <HiMiniReceiptRefund size={40} className="text-slate-600" />
                <div className="space-y-1">
                    <p className="font-semibold">
                        Devoluciones
                    </p>
                    <p className="text-sm">Devuelve tus productos fácilmente</p>
                </div>
            </div>
            <div className="flex items-center gap-6">
                <FaHammer size={40} className="text-slate-600" />
                <div className="space-y-1">
                    <p className="font-semibold">
                        Soporte 24/7
                    </p>
                    <p className="text-sm">Estamos aquí para ayudarte en todo momento</p>

                </div>
            </div>
            <div className="flex items-center gap-6">
                <BiWorld size={40} className="text-slate-600" />
                <div className="space-y-1">
                    <p className="font-semibold">
                        Soporte 24/7
                    </p>
                    <p className="text-sm">Estamos aquí para ayudarte en todo momento</p>

                </div>
            </div>
        </div>
    </div>

}