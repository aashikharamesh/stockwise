from twilio.rest import Client

# Your Twilio Account SID and Auth Token
account_sid = 'AC3b2d3c437f41775204a26aa4023524cd'
auth_token = '09c5570b2e372510b136d3ee085c183b'

# Initialize Twilio Client
client = Client(account_sid, auth_token)

# Your Twilio phone number (bought from Twilio)
twilio_phone_number = '+16508303232'

# The recipient's phone number
recipient_phone_number = '+91 89035 67314'

# The message you want to send
message_body = 'Hello,Aashika,Hope you are doing well! ,Your Todays gain is ₹36.35 with +1.9%'

try:
    # Send the message
    message = client.messages.create(
        body=message_body,
        from_=twilio_phone_number,
        to=recipient_phone_number
    )
    print("Message sent successfully!")
    print("Message SID:", message.sid)
except Exception as e:
    print("An error occurred:", str(e))
