import { expect } from 'earl'
import { ContractConfigModel } from '../models/ContractConfigModel'
import { getFieldMutators } from './fieldMutators'

const toSourceTitle = (
  key: string,
  inConfig: string | undefined,
  inTemplate: string | undefined,
) => {
  if (inConfig !== undefined && inTemplate !== undefined) {
    return `${key}: ${inConfig} in the config, ${inTemplate} in the template`
  }
  if (inConfig !== undefined) {
    return `${key}: ${inConfig}, set in the config`
  }
  return `${key}: ${inTemplate}, set in the template`
}

describe('getFieldMutators', () => {
  it('drops template mutators when config overrides permissions on the actor field', () => {
    const templateModel = ContractConfigModel.fromRawJsonc(`{
      "fields": {
        "owner": {
          "permissions": [{ "type": "interact", "mutates": ["verifier"] }]
        },
        "guardian": {
          "permissions": [{ "type": "interact", "mutates": ["verifier"] }]
        }
      }
    }`)
    const configModel = ContractConfigModel.fromRawJsonc(`{
      "fields": {
        "owner": {
          "permissions": []
        }
      }
    }`)

    expect(
      getFieldMutators('verifier', configModel, templateModel, toSourceTitle),
    ).toEqual([
      {
        actorField: 'guardian',
        isFromConfig: false,
        title: 'mutated by: guardian, set in the template',
      },
    ])
  })

  it('uses config mutators when config replaces an actor field permissions array', () => {
    const templateModel = ContractConfigModel.fromRawJsonc(`{
      "fields": {
        "owner": {
          "permissions": [{ "type": "interact", "mutates": ["verifier"] }]
        }
      }
    }`)
    const configModel = ContractConfigModel.fromRawJsonc(`{
      "fields": {
        "owner": {
          "permissions": [{ "type": "interact", "mutates": ["verifier"] }]
        }
      }
    }`)

    expect(
      getFieldMutators('verifier', configModel, templateModel, toSourceTitle),
    ).toEqual([
      {
        actorField: 'owner',
        isFromConfig: true,
        title: 'mutated by: owner, set in the config',
      },
    ])
  })
})
