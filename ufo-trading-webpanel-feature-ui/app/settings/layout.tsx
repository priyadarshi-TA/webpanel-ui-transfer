import BaseLayout from "@/components/layout/BaseLayout"
import SettingTab from "@/components/shared/setting/SettingTab"
import React from 'react'

const SettingsLayout = ({children}: {children: React.ReactNode}) => {
  return (
  <BaseLayout title="Settings">
    <div className="flex items-start gap-3 max-lg:block">
      <SettingTab />
      <div className="flex-1 flex flex-col gap-3">
          {children}
      </div>
    </div>
  </BaseLayout>
  )
}

export default SettingsLayout