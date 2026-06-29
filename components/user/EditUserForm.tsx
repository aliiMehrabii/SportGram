"use client"

import { useState, useTransition } from "react"
import { SubmitHandler, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import Heading from "../common/Heading"
import FormField from "../common/FormField"
import Alert from "../common/Alert"
import Button from "../common/Button"
import { User } from "@prisma/client"
import { EditProfileSchema, EditProfileSchemaType } from "@/schemas/EditProfileSchema"
import { editUser } from "@/actions/users/edit-user"
import { tags } from "@/lib/tags"
import { deleteUser } from "@/actions/users/delete-user"
import { signOut } from "next-auth/react"

const EditUserForm = ({ user, isCredentials }: { user: User, isCredentials: boolean }) => {
    const [isPending, startTransition] = useTransition()
    const [isDeleting, startDeleting] = useTransition()
    const [error, setError] = useState<string | undefined>('')
    const [success, setSuccess] = useState<string | undefined>('')
    const [deleteError, setDeleteError] = useState<string | undefined>('')
    const [deleteSuccess, setDeleteSuccess] = useState<string | undefined>('')

    const { register, handleSubmit, formState: { errors } } = useForm<EditProfileSchemaType>({
        resolver: zodResolver(EditProfileSchema),
        defaultValues: {
            name: user.name || undefined,
            email: user.email || undefined,
            bio: user.bio || undefined,
            tags: user.tags || undefined
        }
    })

    const onSubmit: SubmitHandler<EditProfileSchemaType> = (data) => {
        setSuccess('')
        setError('')
        startTransition(() => {
            editUser(data, user.id).then(res => {
                if (res?.error) {
                    setError(res.error)
                }

                if (res?.success) {
                    setSuccess(res.success)
                }
            })
        })
    }

    const onDelete = () => {
        setDeleteSuccess('')
        setDeleteError('')
        startDeleting(() => {
            deleteUser(user.id).then(res => {
                setDeleteError(res.error)
                setDeleteSuccess(res.success)
                if (res.success) {
                    setTimeout(() => {
                        signOut();
                    }, 5000);
                }
            })
        })
    };

    return (<>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col max-w-[500px] m-auto mt-8 gap-2">
            <Heading title="بروزرسانی پروفایل" lg />
            <FormField
                id='name'
                register={register}
                errors={errors}
                placeholder="نام"
                disabled={isPending}
                label="نام"
            />
            {isCredentials && <FormField
                id='email'
                register={register}
                errors={errors}
                placeholder="ایمیل"
                disabled={isPending || !isCredentials}
                label="ایمیل"
            />}

            <FormField
                id='bio'
                register={register}
                errors={errors}
                placeholder="بیوگرافی"
                disabled={isPending}
                label="بیوگرافی"
            />

            <fieldset className="flex flex-col">
                <legend className="mb-2 pr-2">انتخاب تگ‌ها</legend>
                <div className="flex gap-4 flex-wrap w-full">
                    {tags.map((tag) => {
                        if (tag === "All") return null

                        return <label key={tag} className="flex items-center space-x-2">
                            <input
                                type="checkbox"
                                value={tag}
                                {...register("tags")}
                                disabled={false}
                            />
                            <span>{tag}</span>
                        </label>
                    })}
                </div>
            </fieldset>

            {error && <Alert message={error} error />}
            {success && <Alert message={success} success />}
            <Button type="submit" label={isPending ? "در حال ذخیره..." : "ذخیره تغییرات"} disabled={isPending} />
        </form>
        <div className="max-w-[500px] m-auto mt-12">
            <div className="text-rose-500">
                <Heading title="منطقه خطر" lg />
            </div>
            {deleteError && <Alert message={deleteError} error />}
            {deleteSuccess && <Alert message={deleteSuccess} success />}
            <Button label={isDeleting ? "در حال حذف..." : "حذف حساب کاربری"} outlined type="button" className="mt-4" onClick={() => onDelete()} />
        </div>
    </>
    );
}

export default EditUserForm;