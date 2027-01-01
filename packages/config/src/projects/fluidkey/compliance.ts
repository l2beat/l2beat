import { definePrivacyCompliance } from '../../common/privacyCompliance'

const KIT =
  'https://github.com/fluidkey/fluidkey-stealth-account-kit/blob/2a4ccfafef127165c11ba16fc16235c919698ec2/src/'

export const fluidkeyCompliance = definePrivacyCompliance({
  description:
    'Bank transfers through Noah need identity verification. Hide Trail, an optional route for more privacy, sends funds through Houdini and two exchanges, which see the route and run AML monitoring. Fluidkey submits every send, so a user it refuses needs the open tools SARA and Eternal Safe to move their funds.',
  privacy: [
    {
      rung: 3,
      holders: [{ role: 'service', entity: 'Fluidkey' }],
      text: "Fluidkey holds every user's viewing key, so it can link all their Safes and tie their activity to their account.",
      source: {
        title: 'Private viewing key shared with the service',
        url: KIT + 'extractViewingPrivateKeyNode.ts#L14-L30',
      },
    },
  ],
  funds: [
    {
      rung: 2,
      holders: [{ role: 'relayer', entity: 'Fluidkey' }],
      text: 'Fluidkey can refuse to submit a send. You can then move the funds of every Safe that SARA finds with the open tools SARA and Eternal Safe.',
      source: {
        contract: 'SmartAccountRelayer',
        title: "Fluidkey's relayer contract submits every send",
      },
    },
  ],
})
