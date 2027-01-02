import Link from 'next/link'
import Image from 'next/image'
import '@/components/ServiceCard.css'

export default function ServiceCard({ service, index = 0 }) {
  return (
    <Link href={service.slug} className="svc-card">
      <div className="svc-img-wrap">
        <Image src={service.image} alt={service.h1} width={600} height={400} sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px" />
      </div>
      <div className="svc-body">
        <div className="svc-num" data-num={`0${index + 1}`} aria-hidden="true" />
        <div className="svc-icon"><i className={service.icon} /></div>
        <h3>{service.name}</h3>
        <p>{service.desc}</p>
        <ul className="svc-list">
          {service.features.map((f, i) => (
            <li key={i}><i className="ri-arrow-right-s-line" />{f}</li>
          ))}
        </ul>
        <span className="svc-link">
          Learn more <i className="ri-arrow-right-line" />
        </span>
      </div>
    </Link>
  )
}
