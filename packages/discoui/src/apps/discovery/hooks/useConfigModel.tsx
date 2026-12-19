import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useCallback, useMemo, useState } from 'react'
import { toast } from 'sonner'
import { updateConfigFile } from '../../../api/api'
import { useDebouncedCallback } from '../../../utils/debounce'
import { toggleInList } from '../../../utils/toggleInList'
import { ConfigModel } from '../models/ConfigModel'
import type { FieldConfigModel } from '../models/FieldConfigModel'
import { invalidateProjectPayloads } from './projectQuery'

type Props = {
  project: string
  config: string
  selectedAddress: string
}

export function useConfigModel({ project, config, selectedAddress }: Props) {
  const queryClient = useQueryClient()
  const [prevConfig, setPrevConfig] = useState(config)
  const [configModel, setConfigModel] = useState(() =>
    ConfigModel.fromRawJsonc(config ?? '{}'),
  )
  if (config !== prevConfig) {
    setPrevConfig(config)
    setConfigModel(ConfigModel.fromRawJsonc(config ?? '{}'))
  }

  const debouncedInvalidateProject = useDebouncedCallback(
    (savedProject: string) => {
      queryClient.invalidateQueries({
        queryKey: ['config-sync-status', savedProject],
      })
      invalidateProjectPayloads(queryClient, savedProject)
    },
  )

  const toggleIgnoreMethods = (fieldName: string) => {
    const current = configModel.getIgnoredMethods(selectedAddress) ?? []
    const updated = toggleInList(fieldName, current)
    const newModel = configModel.setIgnoreMethods(selectedAddress, updated)
    setConfigModel(newModel)
    saveModelContents(newModel)
  }

  const toggleIgnoreRelatives = (fieldName: string) => {
    const current = configModel.getIgnoreRelatives(selectedAddress)
    // wildcard `true` ignores every field already; toggle is a no-op
    if (current === true) return
    const updated = toggleInList(fieldName, current ?? [])
    const newModel = configModel.setIgnoreRelatives(selectedAddress, updated)
    setConfigModel(newModel)
    saveModelContents(newModel)
  }

  const toggleIgnoreInWatchMode = (fieldName: string) => {
    const current = configModel.getIgnoreInWatchMode(selectedAddress) ?? []
    const updated = toggleInList(fieldName, current)
    const newModel = configModel.setIgnoreInWatchMode(selectedAddress, updated)
    setConfigModel(newModel)
    saveModelContents(newModel)
  }

  const setFieldSeverity = (
    fieldName: string,
    severity: 'HIGH' | 'MEDIUM' | 'LOW' | undefined,
  ) => {
    const newModel = configModel.setFieldSeverity(
      selectedAddress,
      fieldName,
      severity,
    )
    setConfigModel(newModel)
    saveModelContents(newModel)
  }

  const getFieldSeverity = (fieldName: string) => {
    return configModel.getFieldSeverity(selectedAddress, fieldName)
  }

  const getFieldDescription = (fieldName: string) => {
    return configModel.getFieldDescription(selectedAddress, fieldName)
  }

  const getFieldPermissions = (fieldName: string) => {
    return configModel.getFieldPermissions(selectedAddress, fieldName)
  }

  const getFieldDependency = (fieldName: string) => {
    return configModel.getFieldDependency(selectedAddress, fieldName)
  }

  const getFieldMutators = (targetField: string) => {
    return configModel.getFieldMutators(selectedAddress, targetField)
  }

  const setFieldDescription = (
    fieldName: string,
    description: string | undefined,
  ) => {
    const newModel = configModel.setFieldDescription(
      selectedAddress,
      fieldName,
      description,
    )
    setConfigModel(newModel)
    saveModelContents(newModel)
  }

  const setCategory = (category: string | undefined) => {
    const newModel = configModel.setCategory(selectedAddress, category)
    setConfigModel(newModel)
    saveModelContents(newModel)
  }

  const setDescription = (description: string | undefined) => {
    const newModel = configModel.setContractDescription(
      selectedAddress,
      description,
    )
    setConfigModel(newModel)
    saveModelContents(newModel)
  }

  const setFieldHandler = (
    fieldName: string,
    handler: FieldConfigModel['handler'],
  ) => {
    const newModel = configModel.setFieldHandler(
      selectedAddress,
      fieldName,
      handler,
    )
    setConfigModel(newModel)
    saveModelContents(newModel)
  }

  const getFieldHandler = (fieldName: string) => {
    return configModel.getFieldHandler(selectedAddress, fieldName)
  }

  const getFieldHandlerString = (fieldName: string) => {
    return configModel.getFieldHandlerString(selectedAddress, fieldName)
  }

  const getFieldEdit = (fieldName: string) => {
    return configModel.getFieldEdit(selectedAddress, fieldName)
  }

  const getFieldEditString = (fieldName: string) => {
    return configModel.getFieldEditString(selectedAddress, fieldName)
  }

  const configString = useMemo(() => {
    return configModel.toString()
  }, [configModel])

  const saveMutation = useMutation({
    mutationFn: async (configString: string) => {
      await updateConfigFile(project, configString)
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ['configs', project],
      })
      // Debounced invalidation to prevent excessive refetching during rapid edits
      debouncedInvalidateProject(project)
    },
    onError: (error) => {
      toast.error(`Failed to save config file - ${project}`, {
        description: <pre>{error.message}</pre>,
      })
    },
  })

  const saveModelContents = (model: ConfigModel) => {
    saveMutation.mutate(model.toFileContents())
  }

  const saveRaw = useCallback(
    (configString: string) => {
      const newModel = ConfigModel.fromRawJsonc(configString)
      setConfigModel(newModel)
      saveModelContents(newModel)
    },
    [project],
  )

  const isInSync = useMemo(() => {
    return !configModel.diff(ConfigModel.fromRawJsonc(config ?? '{}'))
  }, [configModel, config])

  return {
    configModel,
    toggleIgnoreMethods,
    toggleIgnoreRelatives,
    toggleIgnoreInWatchMode,
    setFieldSeverity,
    getFieldSeverity,
    getFieldDescription,
    setFieldDescription,
    getFieldPermissions,
    getFieldDependency,
    getFieldMutators,
    setFieldHandler,
    getFieldHandler,
    getFieldHandlerString,
    getFieldEdit,
    getFieldEditString,
    setCategory,
    setDescription,

    save: saveRaw,

    files: {
      config: configString,
    },

    ignoreMethods: configModel.getIgnoredMethods(selectedAddress),
    ignoreRelatives: configModel.getIgnoreRelatives(selectedAddress),
    ignoreInWatchMode: configModel.getIgnoreInWatchMode(selectedAddress),
    category: configModel.getCategory(selectedAddress),
    description: configModel.getDescription(selectedAddress),
    dependencies: configModel.getDependencies(selectedAddress),
    retirement: configModel.getRetirement(selectedAddress),
    nonBlockingSafeGuardFor:
      configModel.getNonBlockingSafeGuardFor(selectedAddress),

    isInSync,
    isSyncPending: saveMutation.isPending,
    isSyncError: saveMutation.isError,
  }
}
