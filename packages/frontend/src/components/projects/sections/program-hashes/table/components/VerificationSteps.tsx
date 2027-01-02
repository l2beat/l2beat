import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '~/components/core/Dialog'
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '~/components/core/Drawer'
import { Markdown } from '~/components/markdown/Markdown'
import { useDrawerOrPopup } from '~/hooks/useBreakpoint'

export function VerificationSteps({
  verificationSteps,
}: {
  verificationSteps?: string
}) {
  const { drawer, popup } = useDrawerOrPopup()
  if (!verificationSteps) {
    return <span className="mt-px font-medium text-label-value-13">None</span>
  }

  const trigger = (
    <div className="font-medium text-label-value-13 text-link underline">
      Verification steps
    </div>
  )

  return (
    <>
      <Dialog {...popup}>
        <DialogTrigger className="max-md:hidden">{trigger}</DialogTrigger>
        <DialogContent className="md:max-w-[720px]">
          <DialogClose />
          <DialogHeader>
            <DialogTitle>Verification steps</DialogTitle>
          </DialogHeader>
          <Markdown className="text-paragraph-16">{verificationSteps}</Markdown>
        </DialogContent>
      </Dialog>
      <Drawer {...drawer}>
        <DrawerTrigger className="md:hidden">{trigger}</DrawerTrigger>
        <DrawerContent className="pb-6 dark:bg-surface-primary">
          <DrawerHeader className="flex items-center justify-between">
            <DrawerTitle className="font-semibold text-label-value-18">
              Verification steps
            </DrawerTitle>
          </DrawerHeader>
          <Markdown className="text-paragraph-15">{verificationSteps}</Markdown>
        </DrawerContent>
      </Drawer>
    </>
  )
}
