import type { ReactNode } from 'react';
import type { ListItemPoint } from '../../pages/About/aboutData';
import Icon from '../Icon/Icon';
interface ListItemProps {
  readonly title: string;
  readonly text?: string;
  readonly image?: ReactNode;
  readonly points?: ListItemPoint[];
}

export default function ListItem({ title, text, image, points }: ListItemProps) {
  return (
    <li className="list__item">
      {image && <p className="list__item-img">{image}</p>}
      <div className="list__item-content">
        <h3 className="list__item-title">{title}</h3>
        <div className="list__item-text">{text}</div>
        {points && (
          <ul className="list__item-points">
            {points.map(({ icon, text }) => (
              <li key={text}>
                <span className="list__item-point-icon">
                  <Icon name={icon} />
                </span>
                {text}
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}
