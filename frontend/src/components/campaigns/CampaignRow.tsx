import { Pencil, Play, Square, Trash2 } from 'lucide-react'
import { Button } from '../ui/Button'
import { cn } from '../../lib/utils'
import type { Campaign } from '../../types/Campaign'

interface CampaignRowProps {
  campaign: Campaign
  onToggleStatus: (id: string) => void
  onEdit: (id: string) => void
  onDelete: (id: string) => void
}

export function CampaignRow({
  campaign,
  onToggleStatus,
  onEdit,
  onDelete,
}: CampaignRowProps) {
  const isActive = campaign.status === 'active'

  return (
    <tr className="border-t border-gray-100">
      <td className="py-4 pr-4">
        <div className="flex items-start gap-2.5">
          <span
            className={cn(
              'mt-1.5 size-2.5 shrink-0 rounded-full',
              isActive ? 'bg-teal-500' : 'bg-red-500',
            )}
            aria-label={isActive ? 'Active' : 'Stopped'}
          />
          <div>
            <p className="text-sm font-semibold text-gray-900">{campaign.name}</p>
            <p className="mt-0.5 text-xs text-gray-500">
              {campaign.keywords.join(', ')}
            </p>
          </div>
        </div>
      </td>

      <td className="px-4 py-4 text-sm text-gray-700">{campaign.frequency}</td>

      <td className="px-4 py-4 text-sm text-gray-700">
        {campaign.dailyRecordLimit}
      </td>

      <td className="py-4 pl-4">
        <div className="flex flex-wrap items-center justify-end gap-2">
          {isActive ? (
            <Button
              variant="danger-outline"
              className="px-2.5 py-1.5"
              onClick={() => onToggleStatus(campaign.id)}
            >
              <Square className="size-3.5 fill-current" />
              Stop
            </Button>
          ) : (
            <Button
              variant="success-outline"
              className="px-2.5 py-1.5"
              onClick={() => onToggleStatus(campaign.id)}
            >
              <Play className="size-3.5 fill-current" />
              Start
            </Button>
          )}

          <Button
            variant="secondary"
            className="px-2.5 py-1.5"
            onClick={() => onEdit(campaign.id)}
          >
            <Pencil className="size-3.5" />
            Edit
          </Button>

          <Button
            variant="danger-outline"
            className="px-2.5 py-1.5"
            onClick={() => onDelete(campaign.id)}
          >
            <Trash2 className="size-3.5" />
            Delete
          </Button>
        </div>
      </td>
    </tr>
  )
}
