import '../Css/Pages/MainNew.css';
import '../Css/Font.css'; 

import SvgMaps from '../Parts/SvgMaps'

// Font Awesome
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClipboardList, faSignal, faArrowRightToBracket, faShareFromSquare } from '@fortawesome/free-solid-svg-icons';

import LogoPatra from '../../public/Images/Logo-Prima.png';


function MainNew() {

    return (
        <div className='PageMainNew'>
            <div className='main-new-header px-5'>
                <div className='header-logo-prima'>
                    <img className='LogoPatra' src={LogoPatra} alt="LogoPatra" />
                </div>
                <div className='header-total-ticket '>
                    <div className='upper-hr gap-3'>
                        <h1>1000</h1>
                        <div className='icon-ticket gap-1'>
                            <FontAwesomeIcon icon={faClipboardList} size='xl' />
                            <div>
                                <FontAwesomeIcon icon={faSignal} size='2xl' />
                                <p>Ticket</p>
                            </div>
                        </div>
                    </div>
                    <div className='hr'></div>
                    <div className='lower-hr gap-2'>
                        <p>Low <span>300</span></p>
                        <div className='vl'></div>
                        <p>Medium <span>300</span></p>
                        <div className='vl'></div>
                        <p>Height <span>300</span></p>
                    </div>
                </div>
            </div>

            <div className='SvgMaps'>
                <SvgMaps />
            </div>

            <div className='main-new-bottom px-5'>
                <div className='main-new-bottom-left'>
                    <div className='main-parent-ticket-border gap-2'>
                        <div className='main-new-ticket-border' style={{border: "7.5px solid #1767B3"}}>
                        <p className='fwb text-blue'><FontAwesomeIcon icon={faArrowRightToBracket} /></p>
                        </div>
                        <div className='count-ticket-border'>
                            <p className='fwb'>50</p>
                            <p>Open</p>
                        </div>
                    </div>
                    <div className='main-parent-ticket-border gap-2'>
                        <div className='main-new-ticket-border' style={{border: "7.5px solid #1767B3"}}>
                        <p className='fwb text-blue'><FontAwesomeIcon icon={faShareFromSquare} /></p>
                        </div>
                        <div className='count-ticket-border'>
                            <p className='fwb'>50</p>
                            <p>Open</p>
                        </div>
                    </div>
                    <div className='main-parent-ticket-border gap-2'>
                        <div className='main-new-ticket-border' style={{border: "7.5px solid #1767B3"}}>
                        <p className='fwb text-blue'><FontAwesomeIcon icon={faArrowRightToBracket} /></p>
                        </div>
                        <div className='count-ticket-border'>
                            <p className='fwb'>50</p>
                            <p>Open</p>
                        </div>
                    </div>
                    <div className='main-parent-ticket-border gap-2'>
                        <div className='main-new-ticket-border' style={{border: "7.5px solid #1767B3"}}>
                        <p className='fwb text-blue'><FontAwesomeIcon icon={faArrowRightToBracket} /></p>
                        </div>
                        <div className='count-ticket-border'>
                            <p className='fwb'>50</p>
                            <p>Open</p>
                        </div>
                    </div>
                    <div className='main-parent-ticket-border gap-2'>
                        <div className='main-new-ticket-border' style={{border: "7.5px solid #1767B3"}}>
                        <p className='fwb text-blue'><FontAwesomeIcon icon={faArrowRightToBracket} /></p>
                        </div>
                        <div className='count-ticket-border'>
                            <p className='fwb'>50</p>
                            <p>Open</p>
                        </div>
                    </div>
                    <div className='main-parent-ticket-border gap-2'>
                        <div className='main-new-ticket-border' style={{border: "7.5px solid #1767B3"}}>
                        <p className='fwb text-blue'><FontAwesomeIcon icon={faArrowRightToBracket} /></p>
                        </div>
                        <div className='count-ticket-border'>
                            <p className='fwb'>50</p>
                            <p>Open</p>
                        </div>
                    </div>
                </div>

                <div className='main-new-bottom-right gap-5'>
                    <div className='header-total-ticket '>
                        <div className='upper-hr gap-3'>
                            <h1>12</h1>
                            <div className='icon-ticket gap-1'>
                                <FontAwesomeIcon icon={faClipboardList} size='xl' />
                                <FontAwesomeIcon icon={faSignal} size='2xl' />
                                <div>
                                </div>
                            </div>
                        </div>
                        <p className='text-end'>Process Owner</p>
                        <div className='hr'></div>
                        <div className='lower-hr gap-2'>
                            <p>Online <span>7</span></p>
                            <div className='vl'></div>
                            <p>Offline <span>5</span></p>
                        </div>
                    </div>
                    <div className='header-total-ticket '>
                        <div className='upper-hr gap-3'>
                            <h1>12</h1>
                            <div className='icon-ticket gap-1'>
                                <FontAwesomeIcon icon={faClipboardList} size='xl' />
                                <FontAwesomeIcon icon={faSignal} size='2xl' />
                                <div>
                                </div>
                            </div>
                        </div>
                        <p className='text-end'>Process Owner</p>
                        <div className='hr'></div>
                        <div className='lower-hr gap-2'>
                            <p>Online <span>7</span></p>
                            <div className='vl'></div>
                            <p>Offline <span>5</span></p>
                        </div>
                    </div>
                    <div className='header-total-ticket '>
                        <div className='upper-hr gap-3'>
                            <h1>12</h1>
                            <div className='icon-ticket gap-1'>
                                <FontAwesomeIcon icon={faClipboardList} size='xl' />
                                <FontAwesomeIcon icon={faSignal} size='2xl' />
                                <div>
                                </div>
                            </div>
                        </div>
                        <p className='text-end'>Process Owner</p>
                        <div className='hr'></div>
                        <div className='lower-hr gap-2'>
                            <p>Online <span>7</span></p>
                            <div className='vl'></div>
                            <p>Offline <span>5</span></p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MainNew