import { useState, type FormEvent } from 'react'
import { Clock, Megaphone } from 'lucide-react'
import { Button } from '../ui/Button'
import { Card, CardHeader } from '../ui/Card'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { KeywordItem } from '../../components/campaigns/KeywordItem'
import type {
  CampaignFormData,
  ExecutionFrequency,
  Keyword,
} from '../../types/Campaign'

const FREQUENCY_OPTIONS = [
  { value: 'Hourly', label: 'Hourly' },
  { value: 'Daily', label: 'Daily' },
  { value: '2x week', label: '2x week' },
  { value: 'Weekly', label: 'Weekly' },
  { value: 'Monthly', label: 'Monthly' },
]

function createKeyword(text = ''): Keyword {
  return {
    id: crypto.randomUUID(),
    text,
    selected: true,
  }
}

interface CreateCampaignFormProps {
  initialValues?: Partial<CampaignFormData>
  onSaveDraft?: (data: CampaignFormData) => void
  onCreateAndStart?: (data: CampaignFormData) => void
}

export function CreateCampaignForm({
  initialValues,
  onSaveDraft,
  onCreateAndStart,
}: CreateCampaignFormProps) {
  const [name, setName] = useState(initialValues?.name ?? 'Spring SEO Boost')
  const [keywords, setKeywords] = useState<Keyword[]>(
    initialValues?.keywords ?? [
      createKeyword('AI Engineer'),
      createKeyword('NLP Specialist'),
    ],
  )
  const [frequency, setFrequency] = useState<ExecutionFrequency>(
    initialValues?.frequency ?? 'Hourly',
  )
  const [dailyRecordLimit, setDailyRecordLimit] = useState(
    initialValues?.dailyRecordLimit ?? 250,
  )

  const formData = (): CampaignFormData => ({
    name: name.trim(),
    keywords,
    frequency,
    dailyRecordLimit,
  })

  const handleToggle = (id: string) => {
    setKeywords((prev) =>
      prev.map((keyword) =>
        keyword.id === id
          ? { ...keyword, selected: !keyword.selected }
          : keyword,
      ),
    )
  }

  const handleChange = (id: string, text: string) => {
    setKeywords((prev) =>
      prev.map((keyword) =>
        keyword.id === id ? { ...keyword, text } : keyword,
      ),
    )
  }

  const handleRemove = (id: string) => {
    setKeywords((prev) => prev.filter((keyword) => keyword.id !== id))
  }

  const handleAddKeyword = () => {
    setKeywords((prev) => [...prev, createKeyword()])
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    onCreateAndStart?.(formData())
  }

  return (
    <Card>
      <CardHeader icon={<Megaphone className="size-4" />} title="Create campaign" />

      <form className="space-y-5" onSubmit={handleSubmit}>
        <Input
          label="Campaign name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Enter campaign name"
        />

        <div className="flex flex-col gap-1.5">
          <span className="text-sm text-gray-500">Keywords</span>
          <div className="space-y-2">
            {keywords.map((keyword) => (
              <KeywordItem
                key={keyword.id}
                keyword={keyword}
                onToggle={handleToggle}
                onChange={handleChange}
                onRemove={handleRemove}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={handleAddKeyword}
            className="mt-1 w-fit text-sm font-medium text-teal-600 hover:text-teal-700"
          >
            + Add keyword
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Select
            label="Execution frequency"
            icon={<Clock className="size-4" />}
            options={FREQUENCY_OPTIONS}
            value={frequency}
            onChange={(event) =>
              setFrequency(event.target.value as ExecutionFrequency)
            }
          />

          <Input
            label="Daily record limit"
            type="number"
            min={1}
            value={dailyRecordLimit}
            onChange={(event) =>
              setDailyRecordLimit(Number(event.target.value) || 0)
            }
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-1">
          <Button
            type="button"
            variant="secondary"
            onClick={() => onSaveDraft?.(formData())}
          >
            Save draft
          </Button>
          <Button type="submit" variant="primary">
            Create &amp; start
          </Button>
        </div>
      </form>
    </Card>
  )
}
