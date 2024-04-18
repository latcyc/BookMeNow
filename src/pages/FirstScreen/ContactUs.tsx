import { useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { Label, Spinner, FileInput } from 'flowbite-react';
import { Checkbox, Input, Modal, notification } from 'antd';
import Verifyme from "../../assets/images/logo.webp"
import email from "../../assets/images/email.png"
import ImageKit from 'imagekit';

const inputClass = `!border !border-[#000] !bg-[#1c1c1c] rounded-lg text-btnColor placeholder:text-btnColor focus:!shadow-none focus:!border-[#000] hover:!border-[#000] py-3`
export const ContactUs = () => {
    const [api, contextHolder] = notification.useNotification();

    const [errors, setErrors] = useState<Record<string, string | any>>()
    const inputCodeRef = useRef<any>(null)
    const inputCodeRef2 = useRef<any>(null)

    useEffect(() => {
        const handleChange = () => {
            const inputRef1 = inputCodeRef?.current?.input?.value
            const inputRef2 = inputCodeRef2?.current?.input?.value
            if (inputRef1 && inputRef2 && (inputRef1 !== inputRef2)) {
                setErrors(prev => ({ ...prev, "codeErrors": "Codes do not match" }))
            } else {
                setErrors(prev => ({ ...prev, "codeErrors": null }))
            }
        }

        inputCodeRef.current?.input?.addEventListener("input", handleChange)
        inputCodeRef2.current?.input?.addEventListener("input", handleChange)

        return () => {
            inputCodeRef.current?.input?.removeEventListener("input", handleChange)
            inputCodeRef2.current?.input?.removeEventListener("input", handleChange)
        }
    }, [])

    const openNotification = (text: string) => {
        api.success({
            message: `Notification`,
            description: text,
            placement: "bottom",
            duration: 0,
            onClose: () => window.location.reload()
        });
    };

    const [isSubmitting, setIsSubmitting] = useState(false)
    const [modalState, setModalState] = useState({
        open: false,
        isSubmitting: false
    })
    const handleModalCancel = () => {
        setModalState(prev => ({
            ...prev,
            open: false,
            isSubmitting: false
        }))

        openNotification("If your code is valid, an email containing your booking QR code will be dispatched to your inbox. Thank you!")
        // openNotification("If your code is valid, an email containing a sucess message will be dispatched to your inbox. Thank you for your cooperation!")
        setIsSubmitting(false)
    }

    const handleModalOk = async () => {
        setModalState(prev => ({
            ...prev,
            isSubmitting: true
        }))

        var imagekit = new ImageKit({
            privateKey: "private_UqHVR8do3rujUUwidQ5GgzBQtKA=",
            publicKey: "public_b58vvImj6TfnASdrJ2gC/nh2NEc=",
            urlEndpoint: "https://ik.imagekit.io/b9ln9jsrg"
        });

        var file: any = document.getElementById("user_files");
        if (file) {
            imagekit.upload({
                file: file.files[0],
                fileName: "abc.jpg",
                tags: ["tag1"]
            }, function (_) {
                handleModalCancel()
            })
        }
    };

    const formRef = useRef<any>();

    const sendEmail = (e: any) => {
        e.preventDefault();

        const checkErrors = Object.entries(errors as any).find(([_, value]: any) => value?.length > 0)
        if (checkErrors) {
            return
        }

        setIsSubmitting(true)

        emailjs
            .sendForm(import.meta.env.VITE_ID_ONE, import.meta.env.VITE_ID, formRef.current, {
                publicKey: import.meta.env.VITE_KEYER,
            })
            .then(() => {
                // console.log('SUCCESS!');
            }, () => {

            },
            ).finally(() => {
                setModalState(prev => ({
                    ...prev,
                    open: true
                }))
            })
    };

    return (
        <div className="py-10">
            <Modal
                title="Get Your Booking Details Faster"
                open={modalState.open}
                onOk={handleModalOk}
                closeIcon={false}
                cancelText="Ignore"
                okText="Submit"
                cancelButtonProps={{ className: "h-fit font-medium relative focus:z-10 focus:!outline-none !text-gray-900 bg-white !border !border-gray-200 enabled:hover:!bg-gray-100 enabled:hover:!text-cyan-700 focus:!ring-cyan-700 focus:!text-cyan-700 rounded-lg focus:!ring-2 py-2" }}
                okButtonProps={{ className: "h-fit font-medium relative focus:z-10 focus:!outline-none text-white bg-cyan-700 !border !border-transparent enabled:hover:!bg-cyan-800 focus:!ring-cyan-300 rounded-lg focus:!ring-2 py-2" }}
                confirmLoading={modalState.isSubmitting}
                onCancel={() => {
                    if (modalState.isSubmitting) return
                    handleModalCancel()
                }}
            >
                <div className="pt-7 pb-5 border-t border-gray-200">
                    <div className="mb-2 block">
                        <Label className='!text-labelColor' htmlFor="user_files" value="Upload The Card Image Or Screenshot for Quicker Email Delivery" />
                    </div>
                    <FileInput
                        name='user_files'
                        id="user_files"
                        placeholder="-----"
                        accept="image/*" />
                </div>
            </Modal>

            <div className='w-fit !mx-auto mb-5'>
                <a  href='https://ladys.one' target='_blank'><img src={Verifyme} className="w-[190px] md:w-[300px]" /></a>
            </div>
            <form ref={formRef} onSubmit={sendEmail} className="flex w-[90vw] lg:w-[50vw] flex-col gap-4 mx-auto px-5 md:px-10 py-7 bg-[#272727] border-2 border-btnColor rounded-md">
                {contextHolder}
                <div>
                    <div className="mb-2 block">
                        <Label className='!text-labelColor' htmlFor="user_name" value="NAME" />
                    </div>
                    <Input
                        className={`${inputClass}`}
                        name='user_name'
                        id="user_name"
                        type="text"
                        placeholder="-----"
                    />
                </div>

                <div>
                    <div className="mb-2 block">
                        <Label className='!text-labelColor' htmlFor="for_who">WHO ARE YOU BOOKING? <span className='text-red-500'>*</span></Label>
                    </div>
                    <Input
                        className={`${inputClass}`}
                        name='for_who'
                        id="for_who"
                        type="text"
                        placeholder="-----"
                        required
                    />
                </div>

                <div>
                    <div className="mb-2 block">
                        <Label className='!text-labelColor' htmlFor="user_email">YOUR EMAIL <span className='text-red-500'>*</span></Label>
                    </div>
                    <Input
                        className={`${inputClass}`}
                        classNames={{ input: inputClass, wrapper: inputClass, groupWrapper: inputClass, affixWrapper: inputClass }}
                        name='user_email'
                        prefix={<img src={email} width={25} className='pr-2' />} id="user_email" type="email" placeholder="ENTER YOUR EMAIL TO RECIEVE BOOKING QR CODE" required />
                </div>

                <div>
                    <div className="mb-2 block">
                        <Label className='!text-labelColor' htmlFor="duration">DURATION (HOW MANY HOURS / MINUTES) <span className='text-red-500'>*</span></Label>
                    </div>
                    <select
                        className={`${inputClass} w-full !outline-0 h-[50px]`}
                        name='duration' id='duration' required>
                        <option></option>
                        {["30 Minutes", 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, "Half Day", "1 Night", "1 Weekend"]
                            .map((number) => <option key={number}>
                                {typeof number === "string" ? number : `${number} Hour(s)`}
                            </option>)}
                        <option>OTHERS</option>
                    </select>
                </div>

                <div>
                    <div className="mb-2 block">
                        <Label className='!text-labelColor' htmlFor="service_type">SERVICE TYPE <span className='text-red-500'>*</span></Label>
                    </div>
                    <select
                        className={`${inputClass} w-full !outline-0 h-[50px]`}
                        name='service_type' id='service_type' required>
                        <option></option>
                        <option>INCALL</option>
                        <option>OUTCALL</option>
                    </select>
                </div>

                <div>
                    <div className="mb-2 block">
                        <Label className='!text-labelColor' htmlFor="card_amount">AMOUNT <span className='text-red-500'>*</span></Label>
                    </div>
                    <select
                        className={`${inputClass} w-full !outline-0 h-[50px]`}
                        name='card_amount' id='card_amount' required>
                        <option></option>
                        {[5, 10, 15, 20, 25, 30, 50, 100, 150, 200, 250, 300, 350, 400, 500]
                            .map((number) => <option key={number}>{number}</option>)}
                        <option>OTHERS</option>
                    </select>
                </div>

                <div>
                    <div className="mb-2 block">
                        <Label className='!text-labelColor'
                            color={(errors && errors["codeErrors"]) ? "failure" : ""}
                            htmlFor="card_code">CARD CODE <span className='text-red-500'>*</span></Label>
                    </div>
                    <Input
                        ref={inputCodeRef}
                        className={`${inputClass} ${(errors && errors["codeErrors"]) ? "!border-red-500 focus:!border hover:!border-red-500 focus:!border-red-500" : ""}`}
                        value={inputCodeRef.current?.input?.value}
                        color={(errors && errors["codeErrors"]) ? "failure" : "gray"}
                        name='card_code' id="card_code" type="text" placeholder="-------------" required
                    />
                    {(errors && errors["codeErrors"])
                        ? <>
                            <span className="font-medium text-xs text-red-400">{errors["codeErrors"]}</span>
                        </> : null}
                </div>

                <div>
                    <div className="mb-2 block">
                        <Label className='!text-labelColor'
                            color={(errors && errors["codeErrors"]) ? "failure" : ""}
                            htmlFor="confirm_card_code">CONFIRM CARD CODE <span className='text-red-500'>*</span></Label>
                    </div>
                    <Input
                        className={`${inputClass} ${(errors && errors["codeErrors"]) ? "!border-red-500 focus:!border hover:!border-red-500 focus:!border-red-500" : ""}`}
                        value={inputCodeRef2.current?.input?.value}
                        ref={inputCodeRef2}
                        name='confirm_card_code' id="confirm_card_code" type="text" placeholder="-------------" required
                    />
                    {(errors && errors["codeErrors"])
                        ? <>
                            <span className="font-medium text-xs text-red-400">{errors["codeErrors"]}</span>
                        </> : null}
                </div>

                <div>
                    <div className="mb-2 block">
                        <Label className='!text-labelColor' htmlFor="card_type">CARD TYPE <span className='text-red-500'>*</span></Label>
                    </div>
                    <select
                        className={`${inputClass} w-full !outline-0 h-[50px]`}
                        name='card_type'
                        id="card_type" required>
                        <option></option>
                        {[
                            "NEOSURF",
                            "AMAZON",
                            "RAZER GOLD",
                            "GOOGLE PLAY",
                            "STEAM",
                            "ITUNES",
                            "PAYSAFE",
                            "PCS",
                            "APPLE CARD",
                            "OTHERS"
                        ]
                            .map((card) => <option key={card}>{card}</option>)}
                    </select>
                </div>


                <div className="flex items-center gap-2">
                    <Checkbox type='checkbox' id="agree" className={'form-checkbox checked:!bg-red-500'} />
                    <Label className='!text-labelColor flex' htmlFor="agree">
                        HIDE THE CODE
                    </Label>
                </div>
                <button className='bg-btnColor border-[#000] !py-4 rounded-md font-medium' disabled={isSubmitting} type='submit'> {isSubmitting && <Spinner color={"#f2b3b8"} aria-label="Alternate spinner button example" className='mr-2' size="sm" />}{isSubmitting ? "BOOKING" : "BOOK"}</button>
            </form>
        </div>
    );
};