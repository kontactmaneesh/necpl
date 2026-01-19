import './Widget.css'
interface WidgetProps {
  name: string;
}

const Widget = ({name} : WidgetProps) => {
    return ( <>
         <div className="widget-card">
            <h3 className="widget-name">{name}</h3>
        </div>
    </>)

}
export default Widget