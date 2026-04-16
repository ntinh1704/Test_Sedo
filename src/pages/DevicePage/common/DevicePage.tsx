import RenderingCase from '../../../routes/RenderingCase'
import DevicePageDesktop from '../desktop/DevicePage/DevicePageDesktop'
import DevicePageMobile from '../mobile/DevicePageMobile/DevicePageMobile'

const DevicePage = () => {
  return (
    <RenderingCase
      desktopComponent={<DevicePageDesktop />}
      tabletComponent={<DevicePageDesktop />}
      mobileComponent={<DevicePageMobile />}
    />
  )
}

export default DevicePage
