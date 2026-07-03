import { useOutline } from '../../context/OutlineContext'
import { Section, Field, ImageUpload } from '../ui/primitives'
import { getCategoryMeta } from '../../data/catalog'

export function BasicInfoForm() {
  const { data, update } = useOutline()
  const cat = getCategoryMeta(data.category)

  return (
    <>
      <Section title="Workshop Details">
        <div className="space-y-3">
          <Field label="Title" value={data.title} onChange={(v) => update({ title: v })} />
          <Field label="Subtitle" value={data.subtitle} onChange={(v) => update({ subtitle: v })} />
          <Field label="Organization" value={data.organization} onChange={(v) => update({ organization: v })} />
          <Field label="Schedule" value={data.schedule} onChange={(v) => update({ schedule: v })} />
          <Field label="Eligibility" value={data.eligibility} onChange={(v) => update({ eligibility: v })} />
          <Field label="Introduction" value={data.intro} onChange={(v) => update({ intro: v })} multiline />
          <Field label="Footer organization" value={data.footerOrg} onChange={(v) => update({ footerOrg: v })} />
        </div>
      </Section>

      <Section title="Images" hint="Workshop logo & instructor photo">
        <div className="grid grid-cols-2 gap-3">
          <ImageUpload
            label={`${cat.icon} Workshop Logo`}
            hint="Replaces default category icon"
            value={data.images.logo}
            onChange={(logo) => update({ images: { ...data.images, logo } })}
          />
          <ImageUpload
            label="Profile Photo"
            hint="Shown in header (optional)"
            value={data.images.profile}
            onChange={(profile) => update({ images: { ...data.images, profile } })}
          />
        </div>
      </Section>
    </>
  )
}
