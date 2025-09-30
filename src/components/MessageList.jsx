import './message-list.css'

export default function MessageList({ chatMessages = [], className = '' }) {
    if (chatMessages.length === 0) return null;

    return (
            <div className={`message-list-wrapper ${className}`}>
                <ul className={`chat-list`}>
                    {chatMessages.map(message => (
                        message.source === 'ai' ? (
                            <li className="message message-ai" key={message.id}>
                                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <rect width="32" height="32" rx="4" fill="#252929"/>
                                    <path d="M16.3018 18.5189C19.5273 18.5189 22.1421 15.9041 22.1421 12.6786C22.1421 9.45316 19.5273 6.83838 16.3018 6.83838C13.0764 6.83838 10.4616 9.45316 10.4616 12.6786C10.4616 15.9041 13.0764 18.5189 16.3018 18.5189Z" stroke="#AAB1B1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                    <path d="M12.4656 25.162C15.6911 25.162 18.3058 22.5472 18.3058 19.3217C18.3058 16.0962 15.6911 13.4814 12.4656 13.4814C9.24012 13.4814 6.62537 16.0962 6.62537 19.3217C6.62537 22.5472 9.24012 25.162 12.4656 25.162Z" stroke="#AAB1B1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                    <path d="M20.1351 25.162C23.3606 25.162 25.9754 22.5472 25.9754 19.3217C25.9754 16.0962 23.3606 13.4814 20.1351 13.4814C16.9097 13.4814 14.2949 16.0962 14.2949 19.3217C14.2949 22.5472 16.9097 25.162 20.1351 25.162Z" stroke="#AAB1B1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                                <div>{message.message}</div>
                            </li>
                        ) : (
                            <li className="message message-user" key={message.id}>
                                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <rect width="32" height="32" rx="4" fill="#033838"/>
                                    <path d="M18.5641 16.9494C19.8421 16.0537 20.6898 14.513 20.6898 12.7603C20.6898 9.99238 18.5902 7.75 15.9983 7.75C13.4064 7.75 11.3069 9.99238 11.3069 12.7603C11.3069 14.516 12.1545 16.0567 13.4325 16.9494C10.1332 17.9378 7.74995 20.7773 7.74995 24.1304H24.25C24.25 20.7773 21.8667 17.9378 18.5674 16.9494H18.5641Z" stroke="#00CDCD" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                                <div>{message.message}</div>
                            </li>
                        )
                    ))}
                </ul>
            </div>
    );
}
