export default function MeuComponente() {
    return (
        <div>
            <h1 style={{color: 'white', background: 'linear-gradient(90deg, #6a0dad, #9b59b6)', padding: '15px', borderRadius: '20px', textAlign: 'center'}}>
            Olá, esse é o meu video!
            </h1>

            <p style={{color: '#6a0dad', fontSize: '18px', textAlign: 'center', marginTop: '10px'}}>
            Música MPB
            </p>

           <iframe
            width="600"
            height="340"
            src="https://www.youtube.com/embed/E1tOV7y94DY"
            title="Video da Música Águas de Março"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            ></iframe>

        </div>    
    );
}