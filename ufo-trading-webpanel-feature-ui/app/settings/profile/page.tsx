import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Images from "@/utils/images"
import React from 'react'

const Profile = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Profile information</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-8">
          <div className="flex items-center gap-4">
            <Avatar className="size-20 rounded-full">
              <AvatarImage src={Images.PLACEHOLDER_USER} alt="Profile" />
              <AvatarFallback className="size-full rounded-full text-t-secondary bg-b-highlight border border-s-highlight">
                <AvatarImage src={Images.PLACEHOLDER_USER} alt="Profile" />
              </AvatarFallback>
            </Avatar>
            <div>
                <p className="text-caption text-t-secondary">Joined: 2025-01-15</p>
                <p className="text-caption text-t-secondary">Subscription Plan: Pro</p>
                <p className="text-caption text-t-secondary">Last Login: 2025-10-0816:39:2</p>
            </div>
            <Button className="ms-auto relative">
              Update Profile Photo
              <Input
                id="profileImage"
                type="file"
                accept="image/*,.jpg,.jpeg,.png"
                placeholder="Upload preview"
                hasWrapper
                className="absolute inset-0 opacity-0 cursor-pointer z-1 h-auto p-0 rounded-none"
                // {...register('profileInformation.profileImage')}
                // onChange={onFileChange}
                // ref={inputRef}
              />
            </Button>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="fullName" tooltip="This is the name displayed on your profile">Display name</Label>
            <Input
              id="fullName"
              type="text"
              placeholder="Enter display name"
              hasWrapper
            //   aria-invalid={!!profileInfoErrors?.fullName}
            //   {...register('profileInformation.fullName')}
            />
            {/* <FormErrorMessage fieldError={profileInfoErrors?.fullName as FieldError} /> */}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email" tooltip="This is the name displayed on your profile">Email</Label>
            <Input
              id="email"
              type="text"
              placeholder="Enter email"
              hasWrapper
              disabled
              readOnly
            //   aria-invalid={!!profileInfoErrors?.email}
            //   {...register('profileInformation.email')}
            />
            {/* <FormErrorMessage fieldError={profileInfoErrors?.email as FieldError} /> */}
          </div>
        <Button className="me-auto">Update Profile</Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default Profile